const EventEmitter = require('events');
const crypto = require('crypto');

class SignalingServer extends EventEmitter {
  constructor() {
    super();
    this.rooms = new Map(); // roomId -> Set<participantId>
  }

  createRoom() {
    const roomId = crypto.randomUUID();
    this.rooms.set(roomId, new Set());
    return roomId;
  }

  joinRoom(roomId, participantId, metadata = {}) {
    if (!this.rooms.has(roomId)) {
      this.rooms.set(roomId, new Set());
    }
    const room = this.rooms.get(roomId);
    room.add(participantId);

    this.emit(`room:${roomId}`, {
      type: 'user-joined',
      participantId,
      metadata,
      totalParticipants: room.size
    });

    return Array.from(room);
  }

  leaveRoom(roomId, participantId) {
    if (!this.rooms.has(roomId)) return [];
    const room = this.rooms.get(roomId);
    room.delete(participantId);

    this.emit(`room:${roomId}`, {
      type: 'user-left',
      participantId,
      totalParticipants: room.size
    });

    if (room.size === 0) {
      this.rooms.delete(roomId);
    }
    return Array.from(room || []);
  }

  relaySignal(roomId, fromId, toId, signalData) {
    this.emit(`signal:${toId}`, {
      fromId,
      signalData
    });
  }
}

const signalingEngine = new SignalingServer();
module.exports = { SignalingServer, signalingEngine };
