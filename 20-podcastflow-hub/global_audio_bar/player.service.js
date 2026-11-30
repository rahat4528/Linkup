class GlobalAudioBar {
  constructor() {
    this.activeEpisode = null;
    this.isPlaying = false;
    this.positionSec = 0;
    this.playbackRate = 1.0;
  }

  playEpisode(episode) {
    this.activeEpisode = episode;
    this.isPlaying = true;
    this.positionSec = 0;
    return this.getState();
  }

  seek(sec) {
    if (!this.activeEpisode) return 0;
    this.positionSec = Math.max(0, Math.min(sec, this.activeEpisode.durationSec));
    return this.positionSec;
  }

  setSpeed(rate) {
    this.playbackRate = rate;
    return this.playbackRate;
  }

  getState() {
    return {
      episodeId: this.activeEpisode ? this.activeEpisode.id : null,
      isPlaying: this.isPlaying,
      positionSec: this.positionSec,
      playbackRate: this.playbackRate
    };
  }
}

module.exports = { GlobalAudioBar };
