const catalog = [
  {
    id: 'mov_01',
    title: 'Cyberpunk Odyssey',
    genre: 'Sci-Fi',
    rating: 'R',
    synopsis: 'A rogue AI investigator explores neon underbellies of New Tokyo.',
    durationMin: 142,
    streamUrl: 'https://stream.cinestream.io/cyberpunk_hd.mp4',
    isOriginal: true
  },
  {
    id: 'mov_02',
    title: 'Galactic Explorers',
    genre: 'Family',
    rating: 'PG',
    synopsis: 'Two young friends build a telescope that contacts friendly extraterrestrials.',
    durationMin: 98,
    streamUrl: 'https://stream.cinestream.io/galactic_hd.mp4',
    isOriginal: false
  },
  {
    id: 'mov_03',
    title: 'Shadows of the Citadel',
    genre: 'Action',
    rating: 'PG-13',
    synopsis: 'An ancient fortress holds secrets that modern mercenaries attempt to breach.',
    durationMin: 115,
    streamUrl: 'https://stream.cinestream.io/citadel_hd.mp4',
    isOriginal: true
  }
];

function getCatalogRows(maturityLimit = 'NC-17') {
  const ratingRanks = { 'G': 1, 'PG': 2, 'PG-13': 3, 'R': 4, 'NC-17': 5 };
  const userRank = ratingRanks[maturityLimit] || 5;

  const accessible = catalog.filter(m => (ratingRanks[m.rating] || 5) <= userRank);

  return {
    featuredHero: accessible[0] || null,
    rows: [
      { name: 'Originals', items: accessible.filter(m => m.isOriginal) },
      { name: 'Action & Sci-Fi', items: accessible.filter(m => ['Action', 'Sci-Fi'].includes(m.genre)) },
      { name: 'Family & Kids', items: accessible.filter(m => m.genre === 'Family') }
    ]
  };
}

module.exports = { catalog, getCatalogRows };
