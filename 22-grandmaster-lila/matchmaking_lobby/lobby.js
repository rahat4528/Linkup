const queue = [];

function joinQueue(playerId, rating, timeControl = '3+2') {
  const matchIndex = queue.findIndex(p => p.timeControl === timeControl && Math.abs(p.rating - rating) <= 200);
  if (matchIndex !== -1) {
    const opponent = queue.splice(matchIndex, 1)[0];
    return {
      matched: true,
      gameId: `game_${Date.now()}`,
      white: opponent.playerId,
      black: playerId,
      timeControl
    };
  }
  queue.push({ playerId, rating, timeControl });
  return { matched: false };
}

module.exports = { joinQueue };
