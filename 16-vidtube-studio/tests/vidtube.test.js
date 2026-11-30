const test = require('node:test');
const assert = require('node:assert/strict');

const { listHomeFeed, getVideoById } = require('../video_grid/grid.service');
const { queryVideos, TOPIC_CHIPS } = require('../search_discovery/discovery.service');
const { watchVideo, toggleSubscribe, toggleLikeVideo } = require('../watch_player/player.service');
const { getRecommendedQueue, addComment, getVideoComments } = require('../comments_sidebar/sidebar.service');

test('VidTube Studio Video Platform Test Suite', async (t) => {
  const viewerId = 'usr_viewer_42';

  await t.test('Step 1: Home Feed Grid & Video Item Presentation', () => {
    const feed = listHomeFeed();
    assert.equal(feed.length, 3);
    const first = feed[0];
    assert.ok(first.thumbnailUrl);
    assert.ok(first.views > 0);
    assert.equal(first.channelName, 'Architecture Daily');
  });

  await t.test('Step 2: Keyword Search & Topic Chips Filtering', () => {
    assert.ok(TOPIC_CHIPS.includes('Gaming'));

    // Filter by topic chip
    const gamingVideos = queryVideos({ topic: 'Gaming' });
    assert.equal(gamingVideos.length, 1);
    assert.equal(gamingVideos[0].title, 'Speedrun Champions 2026 Grand Finals');

    // Search by keyword
    const searchResults = queryVideos({ query: 'Distributed' });
    assert.equal(searchResults.length, 1);
    assert.equal(searchResults[0].category, 'Coding');
  });

  await t.test('Step 3: Watch Page Player, View Increments, Subscriptions & Likes', () => {
    const initialViews = getVideoById('vid_01').views;

    // View video increments count
    const playback = watchVideo('vid_01', viewerId);
    assert.equal(playback.views, initialViews + 1);

    // Subscribe to channel
    const subState = toggleSubscribe(viewerId, playback.channelId);
    assert.equal(subState.isSubscribed, true);

    // Like video
    const initialLikes = playback.likes;
    const likeState = toggleLikeVideo(viewerId, 'vid_01');
    assert.equal(likeState.isLiked, true);
    assert.equal(likeState.totalLikes, initialLikes + 1);
  });

  await t.test('Step 4: Recommended Queue & Interactive Comment Feed', () => {
    // Recommended sidebar excludes active video
    const queue = getRecommendedQueue('vid_01');
    assert.equal(queue.length, 2);
    assert.ok(!queue.some(v => v.id === 'vid_01'));

    // Add comment
    const comment = addComment('vid_01', 'TechFan99', 'Fantastic architectural walkthrough!');
    assert.equal(comment.text, 'Fantastic architectural walkthrough!');

    const comments = getVideoComments('vid_01');
    assert.equal(comments.length, 1);
  });
});
