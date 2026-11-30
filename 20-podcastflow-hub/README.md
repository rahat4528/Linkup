# PodcastFlow Hub: Audio Episode Publishing & Listener Directory

**Project Blueprint #78**  
**Strict Reference & Stack:** `github.com/johndoe/podcast-app`  
**Pipeline:** Creator Show Upload ➔ Episode Directory & Categories ➔ Persistent Audio Player ➔ Subscriptions

---

## 1. System Overview

PodcastFlow Hub is an audio episode publishing and listener discovery platform. Creators can register podcast shows, publish episodes with cover art and show notes, while listeners filter shows by category, subscribe to feeds, and listen continuously using a persistent global audio bar across page transitions.

---

## 2. Architecture & Modules

- **`show_catalog/`**: Podcast show directory, category filters (`Technology`, `Design`, `Science`, `Business`), and keyword search.
- **`episode_publisher/`**: Creator forms and endpoints for publishing episodes with audio URLs, durations, and release metadata.
- **`global_audio_bar/`**: Persistent audio playback state surviving route transitions with play/pause, seek, and playback speed (`1x`, `1.5x`, `2x`).
- **`listener_subs/`**: Listener subscription graph, new-episode feed aggregation, and unfollow workflows.
- **`tests/`**: Automated test suite validating show discovery, episode publishing, persistent playback, and subscriptions.

---

## 3. Verification & Testing

```bash
npm test
```
