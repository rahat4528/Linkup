const { signalingEngine } = require('../signaling_server/signaling.service');

class PeerCoordinator {
  constructor(localParticipantId) {
    this.localId = localParticipantId;
    this.peers = new Map(); // remoteParticipantId -> { connectionState: 'CONNECTED', streamId }
  }

  initiateCall(remoteId) {
    const offer = { type: 'offer', sdp: `v=0 o=- ${Date.now()} 2 IN IP4 127.0.0.1` };
    this.peers.set(remoteId, { connectionState: 'OFFERING', offer });
    signalingEngine.relaySignal(null, this.localId, remoteId, offer);
    return offer;
  }

  receiveOfferAndAnswer(fromRemoteId, offer) {
    const answer = { type: 'answer', sdp: `v=0 o=- ${Date.now()} 2 IN IP4 127.0.0.1` };
    this.peers.set(fromRemoteId, { connectionState: 'CONNECTED', answer });
    signalingEngine.relaySignal(null, this.localId, fromRemoteId, answer);
    return answer;
  }

  closePeer(remoteId) {
    this.peers.delete(remoteId);
  }

  getConnectedPeerIds() {
    return Array.from(this.peers.keys());
  }
}

module.exports = { PeerCoordinator };
