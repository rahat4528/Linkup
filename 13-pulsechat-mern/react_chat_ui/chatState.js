class ChatUIState {
  constructor() {
    this.activeRoomId = null;
    this.searchQuery = '';
    this.localMessages = [];
  }

  setActiveRoom(roomId) {
    this.activeRoomId = roomId;
  }

  setSearchFilter(query) {
    this.searchQuery = query;
  }

  appendIncomingMessage(message) {
    if (message.roomId === this.activeRoomId) {
      this.localMessages.push(message);
    }
  }

  updateMessageStatus(messageId, status) {
    const msg = this.localMessages.find(m => m._id === messageId);
    if (msg) msg.status = status;
  }
}

module.exports = { ChatUIState };
