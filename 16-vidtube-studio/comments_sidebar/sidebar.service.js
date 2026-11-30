const { videoDatabase } = require('../video_grid/grid.service');

const videoComments = new Map(); // videoId -> [{ id, author, text, timestamp }]

function getRecommendedQueue(currentVideoId, limit = 5) {
  return videoDatabase.filter(v => v.id !== currentVideoId).slice(0, limit);
}

function addComment(videoId, author, text) {
  if (!text || !text.trim()) throw new Error('Comment text is required');
  const comment = {
    id: `comm_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    author,
    text: text.trim(),
    timestamp: 'Just now'
  };

  if (!videoComments.has(videoId)) {
    videoComments.set(videoId, []);
  }
  videoComments.get(videoId).unshift(comment);
  return comment;
}

function getVideoComments(videoId) {
  return videoComments.get(videoId) || [];
}

module.exports = { getRecommendedQueue, addComment, getVideoComments };
