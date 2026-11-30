const { catalog } = require('../catalog_rows/catalog.service');

const playbackSessions = new Map(); // profileId_titleId -> { currentTimeSec, isPlaying }

function openPlaybackModal(profileId, titleId) {
  const movie = catalog.find(m => m.id === titleId);
  if (!movie) throw new Error('Title not found');

  const sessionKey = `${profileId}_${titleId}`;
  let session = playbackSessions.get(sessionKey);
  if (!session) {
    session = {
      profileId,
      titleId,
      title: movie.title,
      streamUrl: movie.streamUrl,
      currentTimeSec: 0,
      durationMin: movie.durationMin,
      isPlaying: true
    };
    playbackSessions.set(sessionKey, session);
  }
  return session;
}

function updatePlaybackPosition(profileId, titleId, currentSec) {
  const sessionKey = `${profileId}_${titleId}`;
  const session = playbackSessions.get(sessionKey);
  if (!session) throw new Error('No active session found');
  session.currentTimeSec = currentSec;
  return session;
}

module.exports = { openPlaybackModal, updatePlaybackPosition };
