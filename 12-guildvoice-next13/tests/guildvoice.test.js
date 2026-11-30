const test = require('node:test');
const assert = require('node:assert/strict');

const { APP_ROUTES, resolveRoute } = require('../app_routes/routes.config');
const { createServer, joinServerByInvite, updateMemberRole, addChannel, MEMBER_ROLES, CHANNEL_TYPES } = require('../server_channels/server.service');
const { postMessage, editMessage, deleteMessage, getChannelMessages } = require('../realtime_chat/chat.service');
const { joinVoiceRoom, leaveVoiceRoom, toggleMediaState, getRoomParticipants } = require('../voice_video_rooms/room.service');

test('GuildVoice Next13 Platform Test Suite', async (t) => {
  let server, textChannel, voiceChannel;
  const ownerId = 'usr_owner_01';
  const memberId = 'usr_guest_02';

  await t.test('Step 1: Next13 Routes & Server Creation with Role Hierarchy', () => {
    // Route resolution
    const route = resolveRoute(APP_ROUTES.CHANNELS, { serverId: 'srv_123', channelId: 'chn_456' });
    assert.equal(route, '/servers/srv_123/channels/chn_456');

    // Server creation
    server = createServer(ownerId, { name: 'Developers Hangout' });
    assert.ok(server.id.startsWith('srv_'));
    assert.equal(server.members[0].role, MEMBER_ROLES.ADMIN);
    assert.ok(server.inviteCode);

    // Guest joins via invite code
    joinServerByInvite(server.inviteCode, memberId);
    assert.equal(server.members.length, 2);
    const guest = server.members.find(m => m.userId === memberId);
    assert.equal(guest.role, MEMBER_ROLES.GUEST);

    // Admin promotes guest to MODERATOR
    updateMemberRole(server.id, ownerId, memberId, MEMBER_ROLES.MODERATOR);
    assert.equal(guest.role, MEMBER_ROLES.MODERATOR);
  });

  await t.test('Step 2: Nested Categorized Text, Audio, and Video Channels', () => {
    // Moderator adds a code-review text channel
    textChannel = addChannel(server.id, memberId, { name: 'code-review', type: CHANNEL_TYPES.TEXT });
    assert.equal(textChannel.name, 'code-review');
    assert.equal(textChannel.type, CHANNEL_TYPES.TEXT);

    // Admin adds a lounge video room
    voiceChannel = addChannel(server.id, ownerId, { name: 'Pair Programming Video', type: CHANNEL_TYPES.VIDEO });
    assert.equal(voiceChannel.type, CHANNEL_TYPES.VIDEO);
    assert.ok(server.channels.length >= 4);
  });

  await t.test('Step 3: Real-Time Bidirectional Messaging, Inline Edit & Moderation Deletion', () => {
    const msg = postMessage(server.id, textChannel.id, memberId, 'DevBob', {
      content: 'Here is the draft PR review link.',
      attachmentUrl: 'https://cdn.guildvoice.io/files/pr_diff.patch'
    });
    assert.equal(msg.content, 'Here is the draft PR review link.');
    assert.equal(msg.edited, false);

    // Author edits message
    const edited = editMessage(msg.id, memberId, 'Here is the final PR review link.');
    assert.equal(edited.content, 'Here is the final PR review link.');
    assert.equal(edited.edited, true);

    // Admin deletes message
    const deleted = deleteMessage(server.id, msg.id, ownerId);
    assert.equal(deleted.deleted, true);
    assert.equal(deleted.content, 'This message has been deleted.');

    // Verify messages retrieval
    const channelMsgs = getChannelMessages(textChannel.id);
    assert.equal(channelMsgs.length, 1);
  });

  await t.test('Step 4: Voice & Video Rooms State Synchronization', () => {
    // Both users join voice/video room
    const p1 = joinVoiceRoom(voiceChannel.id, ownerId, { isMuted: false, isCameraOn: true });
    assert.equal(p1.length, 1);

    const p2 = joinVoiceRoom(voiceChannel.id, memberId, { isMuted: true, isCameraOn: false });
    assert.equal(p2.length, 2);

    // Member un-mutes
    const state = toggleMediaState(voiceChannel.id, memberId, { isMuted: false });
    assert.equal(state.isMuted, false);

    // Member leaves room
    const remaining = leaveVoiceRoom(voiceChannel.id, memberId);
    assert.equal(remaining.length, 1);
  });
});
