# Linkup

Linkup is an open-source mono-repository containing 22 independent, standalone, production-ready applications in the domains of social networking, communication, media distribution, and creative tooling.

Each application is strictly decoupled with its own distinct frontend, backend, database schema, container orchestration, automated test suite, and operational documentation. There is zero runtime coupling or shared databases between applications.

---

## The 22 Applications

1. **`01-social-media-platform` — Social Media Platform**
   A community networking platform featuring user profiles, bidirectional connections, multi-media feeds, public and private interest groups, community events with RSVP tracking, real-time notifications, and tiered content visibility.

2. **`02-instagram-clone` — Visual Media Discovery Platform**
   A visual-first social discovery platform providing multi-image carousels, video reels, 24-hour temporary stories, explore feeds, creator analytics, and media processing pipelines.

3. **`03-twitter-clone` — Microblogging & Real-Time Feed Platform**
   A fast, conversational microblogging system supporting character-managed posts, conversation reply trees, reposts, quote posts, full-text search, and community-driven content moderation.

4. **`04-real-time-chat-application` — Real-Time Chat Application**
   An instant messaging solution with private and group messaging, WebSocket delivery receipts (sent, delivered, read), presence tracking, typing indicators, media uploads, and message search.

5. **`05-email-client` — Webmail & Communication Client**
   A productivity email client supporting standards-based mail sync (IMAP/SMTP and authorized mail APIs), conversation threading, rich-text composition, autosaved drafts, and sanitized HTML email rendering.

6. **`06-spotify-clone` — Audio Catalog & Discovery Platform**
   A music library and discovery platform featuring track, artist, and album catalog navigation, curated playlists, listening history tracking, and HTML5 audio playback engines.

7. **`07-music-streaming-app` — Minimalist Audio Streaming App**
   A focused audio player application with real-time waveform visualization, persistent layout player across page transitions, user upload management, and HTTP Range streaming.

8. **`08-video-conferencing-app` — Real-Time Video Conferencing**
   A real-time video conferencing application featuring WebRTC SFU media routing, participant waiting rooms, host permissions, screen sharing, meeting chat, and device previews.

9. **`09-podcast-platform` — Podcast Publishing & Audio Distribution**
   A creator and listener audio platform featuring RSS 2.0 feed generation, podcast imports with SSRF protection, season/episode management, audio waveform analysis, and subscription feeds.

10. **`10-meme-generator` — Graphic & Meme Generator**
    An interactive graphic creation studio with a layered canvas editor, custom typography, image manipulation, sticker overlays, and client/server parity image rendering.

11. **`11-careergraph-connect` — Professional Networking & Feed Portal**
    A professional networking and feed portal (LinkedIn clone) with persistent profiles, experience graphing, chronological post composer with media attachments, reactions, and connections.

12. **`12-guildvoice-next13` — Community Server & Channel Platform**
    A community server and communications platform (Discord clone) built on Next.js 13 App Router concepts with categorized text/audio/video channels, role moderation, and WebSockets.

13. **`13-pulsechat-mern` — Full-Stack Instant Messaging Workspace**
    A split-pane real-time messaging workspace (WhatsApp clone) with MongoDB change-stream broadcasting, live delivery receipts, and conversation search.

14. **`14-teamthread-pusher` — Low-Latency Workplace Channel Messenger**
    A workplace team messenger (Slack clone) powered by Pusher real-time event broadcasting, presence indicators, typing indicators, and message history hydration.

15. **`15-cinestream-catalog` — Subscription On-Demand Movie Portal**
    An on-demand movie streaming catalog (Netflix clone) with multi-profile selection gate, maturity limit filtering, hero banners, search, and video modal preview.

16. **`16-vidtube-studio` — Video Upload, Playback & Discovery Platform**
    A video discovery platform (YouTube clone) featuring dynamic category chips, keyword query filtering, view counter metrics, channel subscriptions, and interactive comments.

17. **`17-sounddeck-client` — Web-Based Track Streaming & Playlist Player**
    A 3-zone audio streaming client (Spotify web client) with OAuth tokens, user playlist management, instant song search, and persistent bottom playback bar.

18. **`18-pocketbeat-mini` — Lightweight Audio Deck & Track Controller**
    A compact music player and card controller with reactive audio events, click-to-seek progress scrubber, duration formatting, and favorite heart toggles.

19. **`19-meetroom-rtc` — Live Multi-Participant Video Conferencing Suite**
    A real-time video conference suite (Zoom clone) with unique room generation, peer-to-peer WebRTC signaling handshakes, dynamic grid layouts, and call controls.

20. **`20-podcastflow-hub` — Audio Episode Publishing & Listener Directory**
    A podcast creator and listener hub with episode publishing, category discovery, persistent global audio bar, and listener subscription feeds.

21. **`21-arenacast-iptv` — Live Esports & Gaming Channel Stream Aggregator**
    An M3U/IPTV playlist parser and live esports channel aggregator with automated stream reachability validation and channel switching.

22. **`22-grandmaster-lila` — Real-Time Online Chess Arena & Match Server**
    An authoritative online chess server inspired by Lichess with server-side move validation, rating matchmaking, clocks with increments, and PGN archiving.

---

## Deployment Status & GitHub Repositories

All projects are hosted in the Linkup monorepo with dedicated directories. Cloud deployments (Vercel frontend, Render backend) are audited below:

| # | Project Name | GitHub Directory Link | Vercel (Frontend) | Render (Backend) | Hosting / Deployment Status |
|---|---|---|---|---|---|
| 01 | Social Media Platform | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/01-social-media-platform) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 02 | Visual Media Discovery | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/02-instagram-clone) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 03 | Microblogging & Real-Time Feed | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/03-twitter-clone) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 04 | Real-Time Chat Application | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/04-real-time-chat-application) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 05 | Webmail Client | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/05-email-client) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 06 | Audio Catalog & Discovery | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/06-spotify-clone) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 07 | Minimalist Streaming Player | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/07-music-streaming-app) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 08 | Real-Time Video Conferencing | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/08-video-conferencing-app) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 09 | Podcast Publishing Platform | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/09-podcast-platform) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 10 | Graphic & Meme Editor | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/10-meme-generator) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 11 | Professional Networking (CareerGraph) | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/11-careergraph-connect) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 12 | Community Server & Channels (GuildVoice) | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/12-guildvoice-next13) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 13 | Instant Messaging (PulseChat) | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/13-pulsechat-mern) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 14 | Workplace Messenger (TeamThread) | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/14-teamthread-pusher) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 15 | Movie Streaming Catalog (CineStream) | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/15-cinestream-catalog) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 16 | Video Platform (VidTube) | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/16-vidtube-studio) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 17 | Music Streaming Client (SoundDeck) | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/17-sounddeck-client) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 18 | Audio Deck & Controller (PocketBeat) | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/18-pocketbeat-mini) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 19 | Video Conferencing Suite (MeetRoom) | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/19-meetroom-rtc) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 20 | Podcast Directory (PodcastFlow) | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/20-podcastflow-hub) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 21 | Esports IPTV Aggregator (ArenaCast) | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/21-arenacast-iptv) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |
| 22 | Chess Arena Server (Grandmaster) | [GitHub Code](https://github.com/rahat4528/Linkup/tree/main/22-grandmaster-lila) | **Not Deployed** | **Not Deployed** | Local Containerized / Ready |

---

## Polyglot Technology Architecture
In addition to the primary TypeScript/Node.js stack, Linkup incorporates high-performance specialized services written in languages matching developer competencies:
- **Python 3.13 / FastAPI / Scikit-Learn** (`01-social-media-platform/recommendation_service`): TF-IDF content similarity matrix and gravity time-decay feed ranking.
- **Modern C++17** (`07-music-streaming-app/native_engine`): Sub-millisecond PCM audio waveform RMS and peak envelope generator compiled natively with `g++ -O3`.
- **Python 3.13 / Pillow / NumPy** (`10-meme-generator/image_service`): High-speed server-side meme rendering, stroke text compositing, and visual image filters.

---

## Architectural Principles

- **True Isolation**: Each project is an autonomous software artifact. No application shares backend servers, databases, or runtime dependencies with any other.
- **Modern Technology Stack**: Built with TypeScript across the stack (Node.js/NestJS, Next.js/React, Tailwind CSS, PostgreSQL, Redis, Docker).
- **Security & Privacy First**: Robust authentication, role-based and ownership-based access control, server-side input validation, rate limiting, and strict privacy boundary enforcement.
- **Tested & Verified**: Every application includes unit tests, integration tests, API tests, and end-to-end verification.

---

## Directory Structure

```text
Linkup/
  ├── README.md                      # Repository overview and master index
  ├── LICENSE                        # MIT License
  ├── PROGRESS.md                    # Multi-phase execution and verification tracker
  ├── docs/                          # Repository-level documentation
  │   ├── repository-overview.md
  │   ├── architecture.md
  │   ├── technology-stack.md
  │   ├── development-guide.md
  │   ├── project-index.md
  │   └── final-delivery-report.md
  │
  ├── 01-social-media-platform/      # Phase 1: Social Media Platform
  ├── 02-instagram-clone/            # Phase 2: Visual Media Discovery
  ├── 03-twitter-clone/              # Phase 3: Microblogging Platform
  ├── 04-real-time-chat-application/ # Phase 4: Instant Messaging
  ├── 05-email-client/               # Phase 5: Email Client
  ├── 06-spotify-clone/              # Phase 6: Audio Discovery Platform
  ├── 07-music-streaming-app/        # Phase 7: Streaming Audio Player
  ├── 08-video-conferencing-app/     # Phase 8: Video Conferencing
  ├── 09-podcast-platform/           # Phase 9: Podcast Distribution
  └── 10-meme-generator/             # Phase 10: Graphic Editor
```

---

## Master Development Guide

To run any application, navigate to its respective directory:

```bash
cd 01-social-media-platform

# Spin up dedicated infrastructure (PostgreSQL, Redis, Storage)
docker compose up -d

# Backend setup
cd backend
npm install
npm run db:migrate
npm run db:seed
npm run start:dev

# Frontend setup (in a separate terminal)
cd ../frontend
npm install
npm run dev
```

For detailed per-application instructions, see the `README.md` and `docs/` inside each individual application folder.
