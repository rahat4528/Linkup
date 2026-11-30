class CallControlsState {
  constructor(participantId) {
    this.participantId = participantId;
    this.isAudioMuted = false;
    this.isVideoOff = false;
    this.isScreenSharing = false;
    this.chatMessages = [];
  }

  toggleAudio() {
    this.isAudioMuted = !this.isAudioMuted;
    return this.isAudioMuted;
  }

  toggleVideo() {
    this.isVideoOff = !this.isVideoOff;
    return this.isVideoOff;
  }

  toggleScreenShare() {
    this.isScreenSharing = !this.isScreenSharing;
    return this.isScreenSharing;
  }

  sendChatMessage(senderName, messageText) {
    if (!messageText || !messageText.trim()) throw new Error('Message text is required');
    const msg = {
      id: `chat_${Date.now()}`,
      senderId: this.participantId,
      senderName,
      text: messageText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    this.chatMessages.push(msg);
    return msg;
  }
}

module.exports = { CallControlsState };
