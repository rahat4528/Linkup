function validateStreams(channels, reachabilityCheckFn = (url) => !url.includes('dead')) {
  return channels.map(c => ({
    ...c,
    status: reachabilityCheckFn(c.streamUrl) ? 'ONLINE' : 'DEAD'
  })).filter(c => c.status === 'ONLINE');
}

module.exports = { validateStreams };
