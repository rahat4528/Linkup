const { pusherClient } = require('../pusher_client/pusher.service');

const userPresence = new Map(); // userId -> { status: 'ONLINE' | 'OFFLINE', lastSeen }

function setPresence(userId, status = 'ONLINE') {
  const presence = { status, lastSeen: new Date().toISOString() };
  userPresence.set(userId, presence);
  pusherClient.trigger('presence-workspace', 'user-status-changed', { userId, status });
  return presence;
}

function broadcastTyping(channelName, userId, userName, isTyping = true) {
  pusherClient.trigger(channelName, 'client-typing', { userId, userName, isTyping });
}

function getPresence(userId) {
  return userPresence.get(userId) || { status: 'OFFLINE', lastSeen: null };
}

module.exports = {
  setPresence,
  broadcastTyping,
  getPresence
};
