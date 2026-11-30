# ArenaCast IPTV: Live Esports & Gaming Channel Stream Aggregator

**Project Blueprint #89**  
**Strict Reference & Stack:** `IPTV Playlist Engine` (`github.com/iptv-org/iptv`)  
**Pipeline:** M3U Playlist Ingestion ➔ Gaming/Category Filtering ➔ Stream Health Check ➔ Live Channel Player

---

## 1. System Overview

ArenaCast IPTV is a live esports and gaming channel stream aggregator powered by an M3U playlist parsing engine following the `iptv-org` schema. It ingests `.m3u` / `.m3u8` playlists, extracts channel metadata (`tvg-id`, `tvg-logo`, `group-title`), filters channels by esports/gaming categories, validates stream reachability, and drives a live channel switcher with favorites.

---

## 2. Architecture & Modules

- **`m3u_parser/`**: Strict `#EXTM3U` / `#EXTINF` parser extracting channel name, logo, category (`group-title`), and stream URL.
- **`channel_directory/`**: Category-based channel filtering (`Esports`, `Gaming`, `Tech`), search, and regional grouping.
- **`stream_validator/`**: Automated stream health validator marking endpoints as `ONLINE` or `DEAD` and pruning broken streams.
- **`live_player/`**: Channel switching controller, EPG/schedule metadata lookup, and user favorites list.
- **`tests/`**: Automated test suite verifying M3U parsing, category filtering, dead-link pruning, and player channel switching.

---

## 3. Verification & Testing

```bash
npm test
```
