const { shows } = require('../show_catalog/catalog.service');
const episodes = [];

function publishEpisode(creatorId, showId, { title, audioUrl, durationSec, showNotes = '' }) {
  const show = shows.find(s => s.id === showId);
  if (!show) throw new Error('Show not found');
  if (show.creatorId !== creatorId) throw new Error('Forbidden: Only the show creator can publish episodes');

  const ep = {
    id: `ep_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    showId,
    title,
    audioUrl,
    durationSec: Number(durationSec) || 1800,
    showNotes,
    publishedAt: new Date().toISOString()
  };
  episodes.push(ep);
  return ep;
}

function getShowEpisodes(showId) {
  return episodes.filter(e => e.showId === showId);
}

module.exports = { episodes, publishEpisode, getShowEpisodes };
