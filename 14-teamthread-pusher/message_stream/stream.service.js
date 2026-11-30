const { pusherClient } = require('../pusher_client/pusher.service');

const messageStore = new Map(); // channelId -> [{ id, senderId, senderName, text, timestamp }]

function postMessageToChannel(channelId, senderId, senderName, text) {
  if (!text || !text.trim()) throw new Error('Message text is required');
  const msg = {
    id: `tt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    channelId,
    senderId,
    senderName,
    text: text.trim(),
    timestamp: new Date().toISOString()
  };

  if (!messageStore.has(channelId)) {
    messageStore.set(channelId, []);
  }
  messageStore.get(channelId).push(msg);

  // Trigger Pusher live event
  pusherClient.trigger(`channel-${channelId}`, 'new-message', msg);
  return msg;
}

function hydrateChannelMessages(channelId, limit = 50) {
  const all = messageStore.get(channelId) || [];
  return all.slice(-limit);
}

module.exports = {
  postMessageToChannel,
  hydrateChannelMessages
};
