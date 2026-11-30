const activeRooms = new Map(); // channelId -> Map<userId, { isMuted, isCameraOn, joinedAt }>

function joinVoiceRoom(channelId, userId, { isMuted = false, isCameraOn = false } = {}) {
  if (!activeRooms.has(channelId)) {
    activeRooms.set(channelId, new Map());
  }
  const room = activeRooms.get(channelId);
  room.set(userId, {
    userId,
    isMuted,
    isCameraOn,
    joinedAt: new Date().toISOString()
  });
  return Array.from(room.values());
}

function leaveVoiceRoom(channelId, userId) {
  if (!activeRooms.has(channelId)) return [];
  const room = activeRooms.get(channelId);
  room.delete(userId);
  if (room.size === 0) activeRooms.delete(channelId);
  return Array.from(room.values());
}

function toggleMediaState(channelId, userId, { isMuted, isCameraOn }) {
  if (!activeRooms.has(channelId)) throw new Error('Room is inactive');
  const room = activeRooms.get(channelId);
  const participant = room.get(userId);
  if (!participant) throw new Error('Participant not in room');

  if (isMuted !== undefined) participant.isMuted = Boolean(isMuted);
  if (isCameraOn !== undefined) participant.isCameraOn = Boolean(isCameraOn);
  return participant;
}

function getRoomParticipants(channelId) {
  if (!activeRooms.has(channelId)) return [];
  return Array.from(activeRooms.get(channelId).values());
}

module.exports = {
  joinVoiceRoom,
  leaveVoiceRoom,
  toggleMediaState,
  getRoomParticipants
};
