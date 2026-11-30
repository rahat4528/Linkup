const test = require('node:test');
const assert = require('node:assert/strict');
const { parseM3U } = require('../m3u_parser/parser');
const { filterChannels } = require('../channel_directory/directory');
const { validateStreams } = require('../stream_validator/validator');
const { LiveChannelPlayer } = require('../live_player/player');

test('ArenaCast IPTV Aggregator Test Suite', () => {
  const sampleM3U = `
#EXTM3U
#EXTINF:-1 tvg-logo="esl.png" group-title="Esports",ESL Counter-Strike
https://stream.arenacast.io/esl_cs2.m3u8
#EXTINF:-1 tvg-logo="dead.png" group-title="Esports",Broken Stream
https://stream.arenacast.io/dead_link.m3u8
#EXTINF:-1 tvg-logo="retro.png" group-title="Gaming",Retro Speedruns
https://stream.arenacast.io/retro.m3u8
`;

  const parsed = parseM3U(sampleM3U);
  assert.equal(parsed.length, 3);

  const onlineOnly = validateStreams(parsed);
  assert.equal(onlineOnly.length, 2);

  const esports = filterChannels(onlineOnly, { category: 'Esports' });
  assert.equal(esports.length, 1);
  assert.equal(esports[0].name, 'ESL Counter-Strike');

  const player = new LiveChannelPlayer();
  player.tuneIn(esports[0]);
  assert.equal(player.activeChannel.name, 'ESL Counter-Strike');
  assert.deepEqual(player.toggleFavorite(esports[0].id), [esports[0].id]);
});
