const EventEmitter = require('events');

class AudioEngine extends EventEmitter {
  constructor(playlist = []) {
    super();
    this.playlist = playlist;
    this.currentIndex = 0;
    this.currentTime = 0;
    this.isPlaying = false;
  }

  getCurrentTrack() {
    return this.playlist[this.currentIndex] || null;
  }

  play() {
    this.isPlaying = true;
    this.emit('play', this.getCurrentTrack());
  }

  pause() {
    this.isPlaying = false;
    this.emit('pause', this.getCurrentTrack());
  }

  updateTime(newSec) {
    const track = this.getCurrentTrack();
    this.currentTime = Math.min(newSec, track ? track.durationSec : newSec);
    this.emit('timeupdate', { currentTime: this.currentTime, duration: track ? track.durationSec : 0 });

    if (track && this.currentTime >= track.durationSec) {
      this.next();
      this.emit('ended', this.getCurrentTrack());
    }
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.playlist.length;
    this.currentTime = 0;
    this.emit('trackchange', this.getCurrentTrack());
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.playlist.length) % this.playlist.length;
    this.currentTime = 0;
    this.emit('trackchange', this.getCurrentTrack());
  }
}

module.exports = { AudioEngine };
