const { videoDatabase } = require('../video_grid/grid.service');

const TOPIC_CHIPS = ['All', 'Coding', 'Gaming', 'Music', 'Podcasts', 'Architecture'];

function queryVideos({ query = '', topic = 'All' } = {}) {
  let results = videoDatabase;
  if (topic && topic !== 'All') {
    results = results.filter(v => v.category.toLowerCase() === topic.toLowerCase());
  }
  if (query && query.trim()) {
    const q = query.toLowerCase().trim();
    results = results.filter(v => 
      v.title.toLowerCase().includes(q) || 
      v.channelName.toLowerCase().includes(q) ||
      v.description.toLowerCase().includes(q)
    );
  }
  return results;
}

module.exports = { TOPIC_CHIPS, queryVideos };
