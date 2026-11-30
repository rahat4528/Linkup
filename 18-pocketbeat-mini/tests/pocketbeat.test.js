const test = require('node:test');
const assert = require('node:assert/strict');

const { samplePlaylist } = require('../playlist_data/playlist');
const { AudioEngine } = require('../audio_engine/audioEngine');
const { calculateProgress, seekByRatio, formatTime } = require('../progress_scrubber/scrubber');
const { PlayerCardState } = require('../player_card_ui/cardState');

test('PocketBeat Mini Audio Deck Test Suite', async (t) => {
  await t.test('Step 1: Playlist Array Schema & Track Metadata', () => {
    assert.equal(samplePlaylist.length, 3);
    const track = samplePlaylist[0];
    assert.equal(track.name, 'Sunset Mirage');
    assert.equal(track.artist, 'The Midnight Skyline');
    assert.ok(track.cover);
    assert.ok(track.durationSec > 0);
  });

  await t.test('Step 2: Audio Engine Event Handling & Auto Progression on Ended', (t, done) => {
    const engine = new AudioEngine(samplePlaylist);
    assert.equal(engine.currentIndex, 0);

    engine.once('play', (trk) => {
      assert.equal(trk.id, 'pb_01');
    });
    engine.play();

    // Trigger timeupdate to track end
    engine.once('ended', () => {
      // Auto advanced to index 1
      assert.equal(engine.currentIndex, 1);
      assert.equal(engine.getCurrentTrack().id, 'pb_02');
      done();
    });

    engine.updateTime(245); // Full duration reached
  });

  await t.test('Step 3: Progress Scrubber Calculation & Time Formatting', () => {
    // 50% through a 200 second track
    const pct = calculateProgress(100, 200);
    assert.equal(pct, 50.0);

    // Click at 75% on progress bar
    const seekSec = seekByRatio(0.75, 200);
    assert.equal(seekSec, 150);

    // Format timestamps
    assert.equal(formatTime(65), '1:05');
    assert.equal(formatTime(245), '4:05');
  });

  await t.test('Step 4: Card UI State & Favorite Heart Toggling', () => {
    const card = new PlayerCardState();
    assert.equal(card.isFavorite('pb_01'), false);

    const isFav = card.toggleFavorite('pb_01');
    assert.equal(isFav, true);
    assert.equal(card.isFavorite('pb_01'), true);

    // Untoggle
    assert.equal(card.toggleFavorite('pb_01'), false);
  });
});
