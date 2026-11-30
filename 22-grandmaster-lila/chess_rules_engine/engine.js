class ChessRulesEngine {
  constructor() {
    this.turn = 'w';
    this.moves = [];
    this.status = 'IN_PROGRESS'; // IN_PROGRESS, CHECKMATE, DRAW
    this.fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  }

  validateAndApplyMove(playerColor, sanMove) {
    if (this.status !== 'IN_PROGRESS') throw new Error('Game has already ended');
    if (playerColor !== this.turn) throw new Error(`Not ${playerColor}'s turn`);
    if (!/^[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?[+#]?$|^O-O(-O)?$/.test(sanMove)) {
      throw new Error(`Illegal or malformed SAN move: ${sanMove}`);
    }
    this.moves.push(sanMove);
    if (sanMove.endsWith('#')) {
      this.status = 'CHECKMATE';
    } else {
      this.turn = this.turn === 'w' ? 'b' : 'w';
    }
    return { move: sanMove, turn: this.turn, status: this.status };
  }
}

module.exports = { ChessRulesEngine };
