function filterChannels(channels, { category, query } = {}) {
  return channels.filter(c => {
    if (category && c.category.toLowerCase() !== category.toLowerCase()) return false;
    if (query && !c.name.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });
}

module.exports = { filterChannels };
