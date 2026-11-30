const userPlaylists = new Map(); // userId -> [{ id, name, tracks: [] }]

function getUserPlaylists(userId) {
  if (!userPlaylists.has(userId)) {
    userPlaylists.set(userId, [
      { id: 'pl_01', name: 'Synthwave Chill', coverUrl: 'cover_synth.jpg', tracks: ['trk_01', 'trk_02'] },
      { id: 'pl_02', name: 'Coding Focus', coverUrl: 'cover_focus.jpg', tracks: ['trk_03'] }
    ]);
  }
  return userPlaylists.get(userId);
}

function createPlaylist(userId, name) {
  const list = getUserPlaylists(userId);
  const newPl = {
    id: `pl_${Date.now()}`,
    name,
    coverUrl: 'cover_default.jpg',
    tracks: []
  };
  list.push(newPl);
  return newPl;
}

function addTrackToPlaylist(userId, playlistId, trackId) {
  const list = getUserPlaylists(userId);
  const pl = list.find(p => p.id === playlistId);
  if (!pl) throw new Error('Playlist not found');
  if (!pl.tracks.includes(trackId)) {
    pl.tracks.push(trackId);
  }
  return pl;
}

module.exports = { getUserPlaylists, createPlaylist, addTrackToPlaylist };
