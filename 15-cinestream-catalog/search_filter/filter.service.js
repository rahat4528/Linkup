const { catalog } = require('../catalog_rows/catalog.service');

function searchTitles(query, maturityLimit = 'NC-17') {
  if (!query || !query.trim()) return [];
  const ratingRanks = { 'G': 1, 'PG': 2, 'PG-13': 3, 'R': 4, 'NC-17': 5 };
  const userRank = ratingRanks[maturityLimit] || 5;

  const q = query.toLowerCase().trim();
  return catalog.filter(m => {
    const isAllowed = (ratingRanks[m.rating] || 5) <= userRank;
    const matches = m.title.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q) || m.synopsis.toLowerCase().includes(q);
    return isAllowed && matches;
  });
}

module.exports = { searchTitles };
