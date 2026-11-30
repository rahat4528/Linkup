# PocketBeat Mini: Lightweight Audio Deck & Track Controller

**Project Blueprint #76**  
**Strict Reference & Stack:** `Mini-Player Architecture` (`github.com/muhammederdem/mini-player`)  
**Pipeline:** Audio Track Metadata ➔ HTML5 Audio Engine ➔ Animated Cover & Timeline ➔ Transport Controls

---

## 1. System Overview

PocketBeat Mini is a lightweight, mobile-responsive music deck and audio card controller inspired by modern minimal audio players. It manages structured track metadata, emulates HTML5 audio events (`timeupdate`, `loadedmetadata`, `ended`), coordinates smooth progress bar scrubbing with duration timers, toggles track favorites, and supports track progression with auto-advance on completion.

---

## 2. Architecture & Modules

The platform adheres strictly to the blueprint folder layout:

- **`playlist_data/`**: Structured playlist arrays holding track titles, artists, album artwork URLs, and audio file URLs.
- **`audio_engine/`**: Event-driven audio engine reacting to `play`, `pause`, `timeupdate`, `loadedmetadata`, and `ended` events.
- **`progress_scrubber/`**: Click-to-seek calculation, percentage progress derivation ($P = \frac{\text{currentTime}}{\text{duration}} \times 100$), and MM:SS elapsed/remaining time formatting.
- **`player_card_ui/`**: Responsive card UI state, favorite heart toggling, and track transition animation states.
- **`tests/`**: Automated test suite verifying playlist data, audio event propagation, scrubber calculations, and favorite state mutations.

---

## 3. Core Functional Workflows

1. **Playlist Metadata**: Normalized track objects with title, artist, art, and duration.
2. **Audio Engine Events**: Reactive state engine emitting updates on playback progression and auto-advancing on `ended`.
3. **Progress Scrubber**: Translates timeline click ratios directly into seek positions and formats timestamp strings.
4. **Card UI State**: Tracks favorite status per track and manages cover slide transitions.

---

## 4. Verification & Testing

Run tests with:
```bash
npm test
```
