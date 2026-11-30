# VidTube Studio: Video Upload, Playback & Discovery Platform

**Project Blueprint #74**  
**Strict Reference & Stack:** `github.com/manikandanraji/youtube-clone`  
**Pipeline:** Video Feed Discovery ➔ Search & Category Tabs ➔ Watch Page Player ➔ Related Queue & Comments

---

## 1. System Overview

VidTube Studio is a modern video streaming and creator discovery platform inspired by YouTube. It offers a responsive video feed grid with video thumbnails, creator avatars, and views/upload timestamps, dynamic category pill filtering and keyword search, a dedicated watch page player with subscriber counters and like counts, and a recommended video sidebar alongside interactive comment feeds.

---

## 2. Architecture & Modules

The platform adheres strictly to the blueprint folder layout:

- **`video_grid/`**: Video catalog store, thumbnail/metadata presentation, view counts, upload timestamps, and creator channel info.
- **`search_discovery/`**: Dynamic query engine with topic category chips (`All`, `Coding`, `Gaming`, `Podcasts`, `Music`).
- **`watch_player/`**: Watch page state controller, video streaming player state, view count incrementing, like/dislike reactions, and channel subscribe/unsubscribe state.
- **`comments_sidebar/`**: Recommended video queue recommendations and interactive comment feed with timestamps.
- **`tests/`**: Automated test suite verifying feed grid queries, topic filters, watch page playback metrics, subscriptions, and comment additions.

---

## 3. Core Functional Workflows

1. **Home Feed Grid**: Display curated videos with channel metadata, formatted view counters, and duration badges.
2. **Category Tabs & Search**: Filter by topic chips or free-text keywords.
3. **Watch Page & Subscriptions**: Streaming player increments view metrics; viewers subscribe to channels and like videos.
4. **Sidebar Queue & Comments**: Context-aware recommended videos and threaded user comments.

---

## 4. Verification & Testing

Run tests with:
```bash
npm test
```
