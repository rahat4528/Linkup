const test = require('node:test');
const assert = require('node:assert/strict');
const { ChessRulesEngine } = require('../chess_rules_engine/engine');
const { joinQueue } = require('../matchmaking_lobby/lobby');
const { ServerClock } = require('../realtime_board_sync/clockSync');
const { exportPGN, updateElo } = require('../game_archive/archive');

test('Grandmaster Lila Chess Server Test Suite', () => {
  const q1 = joinQueue('gm_1', 1800, '3+2');
  assert.equal(q1.matched, false);
  const q2 = joinQueue('gm_2', 1850, '3+2');
  assert.equal(q2.matched, true);

  const engine = new ChessRulesEngine();
  const clock = new ServerClock(180000, 2000);

  engine.validateAndApplyMove('w', 'e4');
  clock.recordMove('w', 1500);
  assert.equal(clock.w, 180500); // 180000 - 1500 + 2000

  assert.throws(() => engine.validateAndApplyMove('w', 'd4'), /Not w's turn/);
  engine.validateAndApplyMove('b', 'e5');
  engine.validateAndApplyMove('w', 'Qh5');
  engine.validateAndApplyMove('b', 'Nc6');
  engine.validateAndApplyMove('w', 'Bc4');
  engine.validateAndApplyMove('b', 'Nf6');
  const mate = engine.validateAndApplyMove('w', 'Qxf7#');
  assert.equal(mate.status, 'CHECKMATE');

  const pgn = exportPGN('gm_1', 'gm_2', engine.moves, '1-0');
  assert.ok(pgn.includes('1. e4 e5'));
  assert.ok(pgn.includes('Qxf7# 1-0'));

  const ratings = updateElo(1800, 1850, 1);
  assert.ok(ratings.newRatingA > 1800);
  assert.ok(ratings.newRatingB < 1850);
});
