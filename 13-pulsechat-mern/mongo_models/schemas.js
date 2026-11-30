const chatRooms = [];
const messages = [];

const DELIVERY_STATUS = {
  SENT: 'SENT',
  DELIVERED: 'DELIVERED',
  READ: 'READ'
};

function createChatRoom({ name, participants }) {
  if (!name || !participants || !participants.length) {
    throw new Error('Room name and participants are required');
  }
  const room = {
    _id: `room_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    name,
    participants,
    lastMessage: null,
    createdAt: new Date().toISOString()
  };
  chatRooms.push(room);
  return room;
}

function createMessage({ roomId, sender, text }) {
  if (!roomId || !sender || !text || !text.trim()) {
    throw new Error('roomId, sender, and text are required');
  }
  const room = chatRooms.find(r => r._id === roomId);
  if (!room) throw new Error('Chat room not found');

  const msg = {
    _id: `msg_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    roomId,
    sender,
    text: text.trim(),
    status: DELIVERY_STATUS.SENT,
    timestamp: new Date().toISOString()
  };

  messages.push(msg);
  room.lastMessage = msg;
  return msg;
}

module.exports = {
  chatRooms,
  messages,
  DELIVERY_STATUS,
  createChatRoom,
  createMessage
};
