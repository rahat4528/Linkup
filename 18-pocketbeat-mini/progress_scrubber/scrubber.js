function calculateProgress(currentTime, duration) {
  if (!duration || duration <= 0) return 0;
  return Number(((currentTime / duration) * 100).toFixed(2));
}

function seekByRatio(clickRatio, duration) {
  const boundedRatio = Math.max(0, Math.min(1, clickRatio));
  return Math.round(boundedRatio * duration);
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

module.exports = {
  calculateProgress,
  seekByRatio,
  formatTime
};
