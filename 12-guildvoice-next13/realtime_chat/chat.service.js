const { servers, MEMBER_ROLES } = require('../server_channels/server.service');

const messages = [];

function postMessage(serverId, channelId, userId, userName, { content, attachmentUrl = null }) {
  if (!content || !content.trim()) throw new Error('Message content cannot be empty');
  const msg = {
    id: `msg_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    serverId,
    channelId,
    userId,
    userName,
    content: content.trim(),
    attachmentUrl,
    edited: false,
    deleted: false,
    createdAt: new Date().toISOString()
  };
  messages.push(msg);
  return msg;
}

function editMessage(messageId, userId, newContent) {
  const msg = messages.find(m => m.id === messageId);
  if (!msg) throw new Error('Message not found');
  if (msg.userId !== userId) throw new Error('Forbidden: You can only edit your own messages');
  msg.content = newContent.trim();
  msg.edited = true;
  msg.updatedAt = new Date().toISOString();
  return msg;
}

function deleteMessage(serverId, messageId, operatorId) {
  const msg = messages.find(m => m.id === messageId);
  if (!msg) throw new Error('Message not found');

  const server = servers.find(s => s.id === serverId);
  const operator = server ? server.members.find(m => m.userId === operatorId) : null;
  const isPrivileged = operator && (operator.role === MEMBER_ROLES.ADMIN || operator.role === MEMBER_ROLES.MODERATOR);

  if (msg.userId !== operatorId && !isPrivileged) {
    throw new Error('Forbidden: Insufficient permissions to delete message');
  }

  msg.deleted = true;
  msg.content = 'This message has been deleted.';
  return msg;
}

function getChannelMessages(channelId) {
  return messages.filter(m => m.channelId === channelId);
}

module.exports = {
  messages,
  postMessage,
  editMessage,
  deleteMessage,
  getChannelMessages
};
