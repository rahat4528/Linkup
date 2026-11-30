const test = require('node:test');
const assert = require('node:assert/strict');

const { signalingEngine } = require('../signaling_server/signaling.service');
const { PeerCoordinator } = require('../peer_connections/peer.service');
const { calculateGridLayout } = require('../video_grid_ui/grid.service');
const { CallControlsState } = require('../call_controls/controls.service');

test('MeetRoom RTC Video Conferencing Suite Test Suite', async (t) => {
  let roomId;
  const hostId = 'user_host_1';
  const guestId = 'user_guest_2';

  await t.test('Step 1: Unique Room Creation and Participant Join Broadcasts', (t, done) => {
    roomId = signalingEngine.createRoom();
    assert.ok(roomId);

    signalingEngine.once(`room:${roomId}`, (evt) => {
      assert.equal(evt.type, 'user-joined');
      assert.equal(evt.participantId, hostId);
      assert.equal(evt.totalParticipants, 1);
      done();
    });

    signalingEngine.joinRoom(roomId, hostId, { displayName: 'Host Alice' });
  });

  await t.test('Step 2 & 3: Peer-to-Peer Signaling Offer/Answer Handshake', (t, done) => {
    const hostPeer = new PeerCoordinator(hostId);
    const guestPeer = new PeerCoordinator(guestId);

    // Guest listens for signal
    signalingEngine.once(`signal:${guestId}`, ({ fromId, signalData }) => {
      assert.equal(fromId, hostId);
      assert.equal(signalData.type, 'offer');

      // Guest answers
      const answer = guestPeer.receiveOfferAndAnswer(fromId, signalData);
      assert.equal(answer.type, 'answer');
      done();
    });

    // Host initiates call to guest
    const offer = hostPeer.initiateCall(guestId);
    assert.equal(offer.type, 'offer');
  });

  await t.test('Step 4: Dynamic Video Grid Calculation', () => {
    // 1 user = 1x1
    assert.equal(calculateGridLayout(1).columns, 1);
    // 2 users = 2x1
    assert.equal(calculateGridLayout(2).columns, 2);
    // 4 users = 2x2
    const quad = calculateGridLayout(4);
    assert.equal(quad.columns, 2);
    assert.equal(quad.rows, 2);
    // 6 users = 3x2
    const six = calculateGridLayout(6);
    assert.equal(six.columns, 3);
    assert.equal(six.rows, 2);
  });

  await t.test('Step 5: Call Controls, In-Call Chat, and Teardown', () => {
    const controls = new CallControlsState(hostId);
    assert.equal(controls.isAudioMuted, false);

    // Mute microphone
    assert.equal(controls.toggleAudio(), true);
    assert.equal(controls.isAudioMuted, true);

    // Stop camera
    assert.equal(controls.toggleVideo(), true);

    // In-call text chat
    const msg = controls.sendChatMessage('Host Alice', 'Can everyone see my screen?');
    assert.equal(msg.text, 'Can everyone see my screen?');
    assert.equal(controls.chatMessages.length, 1);

    // Leave room teardown
    const remaining = signalingEngine.leaveRoom(roomId, hostId);
    assert.equal(remaining.length, 0);
  });
});
