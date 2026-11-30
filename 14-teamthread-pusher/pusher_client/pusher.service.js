const EventEmitter = require('events');

class MockPusherService extends EventEmitter {
  constructor(appKey = 'mock_key_123', secret = 'mock_secret_abc') {
    super();
    this.appKey = appKey;
    this.secret = secret;
    this.subscriptions = new Map(); // channelName -> Set<userId>
  }

  authenticateChannel(channelName, socketId, customData = {}) {
    return {
      auth: `${this.appKey}:${Buffer.from(`${socketId}:${channelName}`).toString('base64')}`,
      channel_data: JSON.stringify(customData)
    };
  }

  subscribe(channelName, userId) {
    if (!this.subscriptions.has(channelName)) {
      this.subscriptions.set(channelName, new Set());
    }
    this.subscriptions.get(channelName).add(userId);
    return true;
  }

  unsubscribe(channelName, userId) {
    if (this.subscriptions.has(channelName)) {
      this.subscriptions.get(channelName).delete(userId);
    }
  }

  trigger(channelName, eventName, data) {
    this.emit(`${channelName}:${eventName}`, data);
  }
}

const pusherClient = new MockPusherService();
module.exports = { MockPusherService, pusherClient };
