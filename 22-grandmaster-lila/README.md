# Grandmaster Lila: Real-Time Online Chess Arena & Match Server

**Project Blueprint #90**  
**Strict Reference & Stack:** `Lichess / Lila Architecture` (`github.com/lichess-org/lila`)  
**Pipeline:** Matchmaking Lobby ➔ Legal Move Validation Engine ➔ Real-Time Clock & Board Sync ➔ Rating Update

---

## 1. System Overview

Grandmaster Lila is a real-time online chess arena and match server modeled after Lichess (`lila`). It provides authoritative server-side legal move validation (including castling rights, en passant, promotion, check/checkmate), low-latency matchmaking queues (`Bullet`, `Blitz`, `Rapid`), server-authoritative game clocks with increments, and post-game PGN export with Elo rating recalculation.

---

## 2. Architecture & Modules

- **`chess_rules_engine/`**: Server-side board state (FEN), legal move validation, turn enforcement, and game-over detection.
- **`matchmaking_lobby/`**: Time-control matchmaking queues (`1+0`, `3+2`, `10+0`) pairing players by rating proximity.
- **`realtime_board_sync/`**: Authoritative server-side chess clock deduction with move increment and WebSocket move broadcast.
- **`game_archive/`**: PGN move-history archiving, replay scrubber, and Elo rating adjustment engine ($K=32$).
- **`tests/`**: Automated test suite verifying matchmaking, legal/illegal moves, server clock increments, PGN archiving, and Elo updates.

---

## 3. Verification & Testing

```bash
npm test
```
