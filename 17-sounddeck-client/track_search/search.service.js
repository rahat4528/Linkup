const musicCatalog = [
  { id: 'trk_01', title: 'Midnight City Lights', artist: 'Neon Horizon', album: 'Retro Wave 2026', durationSec: 218, audioUrl: '/audio/track1.mp3' },
  { id: 'trk_02', title: 'Cyber Pulse', artist: 'Data Drifter', album: 'Synthetic Dreams', durationSec: 184, audioUrl: '/audio/track2.mp3' },
  { id: 'trk_03', title: 'Binaural Flow', artist: 'Deep Neural', album: 'Alpha Brainwaves', durationSec: 320, audioUrl: '/audio/track3.mp3' }
];

function searchMusic(query) {
  if (!query || !query.trim()) return musicCatalog;
  const q = query.toLowerCase().trim();
  return musicCatalog.filter(t => 
    t.title.toLowerCase().includes(q) ||
    t.artist.toLowerCase().includes(q) ||
    t.album.toLowerCase().includes(q)
  );
}

function getTrackById(id) {
  return musicCatalog.find(t => t.id === id);
}

module.exports = { musicCatalog, searchMusic, getTrackById };
