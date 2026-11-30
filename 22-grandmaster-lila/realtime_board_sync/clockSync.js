class ServerClock {
  constructor(initialMs = 180000, incrementMs = 2000) {
    this.w = initialMs;
    this.b = initialMs;
    this.incrementMs = incrementMs;
  }

  recordMove(color, elapsedMs) {
    this[color] = Math.max(0, this[color] - elapsedMs) + this.incrementMs;
    return { w: this.w, b: this.b };
  }
}

module.exports = { ServerClock };
