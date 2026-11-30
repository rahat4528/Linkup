const { getVideoById } = require('../video_grid/grid.service');

const subscriptions = new Map(); // userId -> Set<channelId>
const likedVideos = new Map(); // userId -> Set<videoId>

function watchVideo(videoId, userId = null) {
  const video = getVideoById(videoId);
  if (!video) throw new Error('Video not found');
  video.views += 1;

  const isSubscribed = userId && subscriptions.has(userId) ? subscriptions.get(userId).has(video.channelId) : false;
  const isLiked = userId && likedVideos.has(userId) ? likedVideos.get(userId).has(videoId) : false;

  return {
    ...video,
    userState: { isSubscribed, isLiked }
  };
}

function toggleSubscribe(userId, channelId) {
  if (!subscriptions.has(userId)) {
    subscriptions.set(userId, new Set());
  }
  const subs = subscriptions.get(userId);
  if (subs.has(channelId)) {
    subs.delete(channelId);
  } else {
    subs.add(channelId);
  }
  return { isSubscribed: subs.has(channelId) };
}

function toggleLikeVideo(userId, videoId) {
  const video = getVideoById(videoId);
  if (!video) throw new Error('Video not found');

  if (!likedVideos.has(userId)) {
    likedVideos.set(userId, new Set());
  }
  const likes = likedVideos.get(userId);
  if (likes.has(videoId)) {
    likes.delete(videoId);
    video.likes -= 1;
  } else {
    likes.add(videoId);
    video.likes += 1;
  }
  return { isLiked: likes.has(videoId), totalLikes: video.likes };
}

module.exports = { watchVideo, toggleSubscribe, toggleLikeVideo };
