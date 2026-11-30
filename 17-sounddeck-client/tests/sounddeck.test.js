const test = require('node:test');
const assert = require('node:assert/strict');

const { issueOAuthToken, parseToken } = require('../auth_tokens/token.service');
const { getUserPlaylists, createPlaylist, addTrackToPlaylist } = require('../playlist_library/library.service');
const { searchMusic, getTrackById } = require('../track_search/search.service');
const { PersistentPlayer } = require('../playback_bar/player.service');

test('SoundDeck Client Streaming Platform Test Suite', async (t) => {
  const userId = 'usr_listener_01';

  await t.test('Step 1: OAuth Token Generation and Validation', () => {
    const token = issueOAuthToken(userId);
    assert.ok(token.accessToken.startsWith('snd_tok_'));
    assert.equal(token.tokenType, 'Bearer');

    const verified = parseToken(`Bearer ${token.accessToken}`);
    assert.equal(verified.valid, true);
  });

  await t.test('Step 2: User Playlist Library Fetch and Creation', () => {
    const playlists = getUserPlaylists(userId);
    assert.equal(playlists.length, 2);

    const newPl = createPlaylist(userId, 'Workout Beats');
    assert.equal(newPl.name, 'Workout Beats');

    addTrackToPlaylist(userId, newPl.id, 'trk_01');
    assert.ok(newPl.tracks.includes('trk_01'));
  });

  await t.test('Step 3: Instant Track, Artist, and Album Search', () => {
    const results = searchMusic('Neon');
    assert.equal(results.length, 1);
    assert.equal(results[0].title, 'Midnight City Lights');

    const albumResults = searchMusic('Synthetic');
    assert.equal(albumResults.length, 1);
    assert.equal(albumResults[0].artist, 'Data Drifter');
  });

  await t.test('Step 4: Persistent Audio Player Transport and Queue Controls', () => {
    const player = new PersistentPlayer();

    // Load queue with 2 tracks
    const current = player.loadQueue(['trk_01', 'trk_02'], 0);
    assert.equal(current.id, 'trk_01');
    assert.equal(player.isPlaying, true);

    // Seek scrubbing
    player.seek(45);
    assert.equal(player.seekPositionSec, 45);

    // Volume control
    player.setVolume(95);
    assert.equal(player.volume, 95);

    // Next track in queue
    const nextTrk = player.nextTrack();
    assert.equal(nextTrk.id, 'trk_02');
    assert.equal(player.seekPositionSec, 0);

    // Toggle pause
    const playing = player.togglePlayPause();
    assert.equal(playing, false);
  });
});
