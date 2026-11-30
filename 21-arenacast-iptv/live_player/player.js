class LiveChannelPlayer {
  constructor() {
    this.activeChannel = null;
    this.favorites = new Set();
  }

  tuneIn(channel) {
    this.activeChannel = channel;
    return this.activeChannel;
  }

  toggleFavorite(channelId) {
    if (this.favorites.has(channelId)) this.favorites.delete(channelId);
    else this.favorites.add(channelId);
    return Array.from(this.favorites);
  }
}

module.exports = { LiveChannelPlayer };
