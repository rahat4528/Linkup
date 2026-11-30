const test = require('node:test');
const assert = require('node:assert/strict');

const { pusherClient } = require('../pusher_client/pusher.service');
const { listChannels, createChannel } = require('../workspace_channels/channel.service');
const { setPresence, broadcastTyping, getPresence } = require('../presence_tracker/presence.service');
const { postMessageToChannel, hydrateChannelMessages } = require('../message_stream/stream.service');

test('TeamThread Pusher Messenger Test Suite', async (t) => {
  const user1 = 'usr_alice';
  const user2 = 'usr_bob';

  await t.test('Step 1 & 2: Pusher Channel Auth & Multi-Channel Sidebar Switching', () => {
    // Channel auth check
    const authData = pusherClient.authenticateChannel('presence-workspace', 'sock_123', { user_id: user1 });
    assert.ok(authData.auth.startsWith('mock_key_123:'));

    // List channels based on role
    const memberChannels = listChannels(user1, 'MEMBER');
    assert.equal(memberChannels.length, 2); // public general & engineering
    const adminChannels = listChannels(user1, 'ADMIN');
    assert.equal(adminChannels.length, 3); // includes leadership

    // Create new project channel
    const newChn = createChannel({ name: 'devops-alerts', topic: 'CI/CD deployment logs' });
    assert.equal(newChn.name, 'devops-alerts');
  });

  await t.test('Step 3: Real-Time Presence & Typing Indicators via Pusher Events', (t, done) => {
    let eventsHeard = 0;

    pusherClient.on('presence-workspace:user-status-changed', (data) => {
      assert.equal(data.userId, user1);
      assert.equal(data.status, 'ONLINE');
      eventsHeard++;
      if (eventsHeard === 2) done();
    });

    pusherClient.on('chn_general:client-typing', (data) => {
      assert.equal(data.userId, user2);
      assert.equal(data.isTyping, true);
      eventsHeard++;
      if (eventsHeard === 2) done();
    });

    setPresence(user1, 'ONLINE');
    assert.equal(getPresence(user1).status, 'ONLINE');

    broadcastTyping('chn_general', user2, 'Bob', true);
  });

  await t.test('Step 4: Message Dispatch & History Hydration on Mount', (t, done) => {
    pusherClient.once('channel-chn_general:new-message', (data) => {
      assert.equal(data.text, 'Team standup in 10 minutes!');
      assert.equal(data.senderName, 'Alice');

      // Hydration check
      const history = hydrateChannelMessages('chn_general');
      assert.equal(history.length, 1);
      assert.equal(history[0].text, 'Team standup in 10 minutes!');
      done();
    });

    postMessageToChannel('chn_general', user1, 'Alice', 'Team standup in 10 minutes!');
  });
});
