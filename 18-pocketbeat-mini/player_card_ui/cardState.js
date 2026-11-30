class PlayerCardState {
  constructor() {
    this.favorites = new Set();
    this.coverTransitioning = false;
  }

  toggleFavorite(trackId) {
    if (this.favorites.has(trackId)) {
      this.favorites.delete(trackId);
    } else {
      this.favorites.add(trackId);
    }
    return this.isFavorite(trackId);
  }

  isFavorite(trackId) {
    return this.favorites.has(trackId);
  }

  triggerTransition() {
    this.coverTransitioning = true;
    setTimeout(() => {
      this.coverTransitioning = false;
    }, 300);
  }
}

module.exports = { PlayerCardState };
