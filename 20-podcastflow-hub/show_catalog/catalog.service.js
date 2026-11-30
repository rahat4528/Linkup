const shows = [];

function createShow(creatorId, { title, category, description, coverArtUrl }) {
  if (!title || !category) throw new Error('Show title and category are required');
  const show = {
    id: `show_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    creatorId,
    title,
    category,
    description: description || '',
    coverArtUrl: coverArtUrl || 'https://cdn.podcastflow.io/default.jpg',
    createdAt: new Date().toISOString()
  };
  shows.push(show);
  return show;
}

function discoverShows({ category, query } = {}) {
  return shows.filter(s => {
    if (category && s.category.toLowerCase() !== category.toLowerCase()) return false;
    if (query && !s.title.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });
}

module.exports = { shows, createShow, discoverShows };
