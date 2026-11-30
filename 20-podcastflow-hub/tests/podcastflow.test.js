const test = require('node:test');
const assert = require('node:assert/strict');
const { createShow, discoverShows } = require('../show_catalog/catalog.service');
const { publishEpisode, getShowEpisodes } = require('../episode_publisher/publisher.service');
const { GlobalAudioBar } = require('../global_audio_bar/player.service');
const { subscribe, getListenerFeed } = require('../listener_subs/subs.service');

test('PodcastFlow Hub Test Suite', () => {
  const show = createShow('creator_1', {
    title: 'Systems Unpacked',
    category: 'Technology',
    description: 'Deep dives into distributed infrastructure'
  });
  assert.equal(discoverShows({ category: 'Technology' }).length, 1);

  const ep = publishEpisode('creator_1', show.id, {
    title: 'Ep 1: Consensus Protocols',
    audioUrl: 'https://cdn.podcastflow.io/ep1.mp3',
    durationSec: 2400
  });
  assert.equal(getShowEpisodes(show.id).length, 1);

  const player = new GlobalAudioBar();
  player.playEpisode(ep);
  player.setSpeed(1.5);
  player.seek(320);
  assert.equal(player.getState().playbackRate, 1.5);
  assert.equal(player.getState().positionSec, 320);

  subscribe('listener_1', show.id);
  assert.equal(getListenerFeed('listener_1').length, 1);
});
