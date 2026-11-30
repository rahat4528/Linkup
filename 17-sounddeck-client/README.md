# SoundDeck Client: Web-Based Track Streaming & Playlist Player

**Project Blueprint #75**  
**Strict Reference & Stack:** `Spotify Client Architecture` (`github.com/JL978/spotify-clone-client`)  
**Pipeline:** OAuth/Session Login ➔ Library & Playlist Fetch ➔ Track Queue Selection ➔ Persistent Bottom Player

---

## 1. System Overview

SoundDeck Client is a web-based music streaming application modeled after the desktop and web clients of Spotify. It implements session and OAuth bearer token management, user playlist and library synchronization, a 3-zone layout (library sidebar, main discovery viewport, persistent bottom audio playback bar), track queue management (play/pause, next/previous, seek scrubbing, volume attenuation), and search across tracks, artists, and albums.

---

## 2. Architecture & Modules

The platform adheres strictly to the blueprint folder layout:

- **`auth_tokens/`**: Session auth tokens, OAuth bearer token generation, token refresh lifecycles, and user identity extraction.
- **`playlist_library/`**: User saved albums, custom user playlists, library fetching, and playlist track mutation (add/remove tracks).
- **`track_search/`**: Full catalog search across tracks, artists, and albums with cover artwork thumbnails and duration calculations.
- **`playback_bar/`**: Persistent playback controller managing active queue index, play/pause state, seek position scrubbing, and volume control levels (0–100%).
- **`tests/`**: Automated test suite verifying auth tokens, playlist mutation, catalog search, and transport queue transitions.

---

## 3. Core Functional Workflows

1. **Auth & Tokens**: Authenticate user and issue bearer tokens for library access.
2. **Library & Playlists**: Retrieve user's custom playlists and liked tracks.
3. **Queue & Transport Controls**: Selecting a track populates the playback queue. Users scrub through tracks with next/previous and seek timestamps.
4. **Instant Search**: Search query filters across track titles, artist names, and album titles.

---

## 4. Verification & Testing

Run tests with:
```bash
npm test
```
