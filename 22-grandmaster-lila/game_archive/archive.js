function exportPGN(whiteName, blackName, moves, result = '1-0') {
  const pgnMoves = [];
  for (let i = 0; i < moves.length; i += 2) {
    const num = Math.floor(i / 2) + 1;
    const pair = moves[i + 1] ? `${moves[i]} ${moves[i + 1]}` : moves[i];
    pgnMoves.push(`${num}. ${pair}`);
  }
  return `[White "${whiteName}"]\n[Black "${blackName}"]\n[Result "${result}"]\n\n${pgnMoves.join(' ')} ${result}`;
}

function updateElo(ratingA, ratingB, scoreA, kFactor = 32) {
  const expectedA = 1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));
  const newRatingA = Math.round(ratingA + kFactor * (scoreA - expectedA));
  const newRatingB = Math.round(ratingB + kFactor * ((1 - scoreA) - (1 - expectedA)));
  return { newRatingA, newRatingB };
}

module.exports = { exportPGN, updateElo };
