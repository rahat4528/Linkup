const { getTrackById } = require('../track_search/search.service');

class PersistentPlayer {
  constructor() {
    this.queue = [];
    this.currentIndex = -1;
    this.isPlaying = false;
    this.seekPositionSec = 0;
    this.volume = 80; // 0 - 100
  }

  loadQueue(trackIds, startIndex = 0) {
    this.queue = trackIds.map(id => getTrackById(id)).filter(Boolean);
    this.currentIndex = Math.max(0, Math.min(startIndex, this.queue.length - 1));
    this.isPlaying = true;
    this.seekPositionSec = 0;
    return this.getCurrentTrack();
  }

  getCurrentTrack() {
    return this.queue[this.currentIndex] || null;
  }

  togglePlayPause() {
    this.isPlaying = !this.isPlaying;
    return this.isPlaying;
  }

  nextTrack() {
    if (this.currentIndex < this.queue.length - 1) {
      this.currentIndex += 1;
      this.seekPositionSec = 0;
      this.isPlaying = true;
    }
    return this.getCurrentTrack();
  }

  previousTrack() {
    if (this.seekPositionSec > 3) {
      // Restart current track if played more than 3 seconds
      this.seekPositionSec = 0;
    } else if (this.currentIndex > 0) {
      this.currentIndex -= 1;
      this.seekPositionSec = 0;
      this.isPlaying = true;
    }
    return this.getCurrentTrack();
  }

  seek(seconds) {
    const track = this.getCurrentTrack();
    if (track) {
      this.seekPositionSec = Math.max(0, Math.min(seconds, track.durationSec));
    }
    return this.seekPositionSec;
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(100, vol));
    return this.volume;
  }
}

module.exports = { PersistentPlayer };
