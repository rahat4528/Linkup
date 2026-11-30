function calculateGridLayout(participantCount) {
  if (participantCount <= 1) {
    return { columns: 1, rows: 1, layoutClass: 'grid-cols-1' };
  } else if (participantCount === 2) {
    return { columns: 2, rows: 1, layoutClass: 'grid-cols-2' };
  } else if (participantCount <= 4) {
    return { columns: 2, rows: 2, layoutClass: 'grid-cols-2 grid-rows-2' };
  } else if (participantCount <= 6) {
    return { columns: 3, rows: 2, layoutClass: 'grid-cols-3 grid-rows-2' };
  } else {
    return { columns: 3, rows: 3, layoutClass: 'grid-cols-3 grid-rows-3' };
  }
}

module.exports = { calculateGridLayout };
