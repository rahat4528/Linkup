const { chatRooms, messages, DELIVERY_STATUS, createChatRoom, createMessage } = require('../mongo_models/schemas');
const { syncStream } = require('../realtime_sync/changeStream');

function handleGetRooms(searchQuery = '') {
  let rooms = chatRooms;
  if (searchQuery) {
    rooms = rooms.filter(r => 
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.participants.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }
  return rooms;
}

function handleSendMessage({ roomId, sender, text }) {
  const message = createMessage({ roomId, sender, text });
  // Broadcast change stream event
  syncStream.broadcastInsert('messages', message);
  return message;
}

function handleUpdateDelivery(messageId, status) {
  const msg = messages.find(m => m._id === messageId);
  if (!msg) throw new Error('Message not found');
  if (!Object.values(DELIVERY_STATUS).includes(status)) {
    throw new Error('Invalid delivery status');
  }
  msg.status = status;
  syncStream.broadcastUpdate('messages', messageId, { status });
  return msg;
}

function handleGetMessages(roomId) {
  return messages.filter(m => m.roomId === roomId);
}

module.exports = {
  handleGetRooms,
  handleSendMessage,
  handleUpdateDelivery,
  handleGetMessages
};
