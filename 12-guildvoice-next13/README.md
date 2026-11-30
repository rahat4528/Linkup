# GuildVoice Next13: Real-Time Community Server & Channel Platform

**Project Blueprint #70**  
**Strict Reference & Stack:** `Next.js 13` (`github.com/antonioerdeljac/next13-discord-clone`)  
**Pipeline:** Server Creation ➔ Text/Audio/Video Channels ➔ Real-Time Socket Messaging ➔ Role Moderation

---

## 1. System Overview

GuildVoice Next13 is a real-time community server and communications platform inspired by Discord. Communities can establish persistent servers with invite codes, organize categorized channels (Text, Voice, and Video), enforce hierarchical role moderation (`ADMIN`, `MODERATOR`, `GUEST`), stream bidirectional chat messages with attachments and inline edit/delete lifecycles, and transition into live WebRTC voice and video rooms.

---

## 2. Architecture & Modules

The project strictly follows the blueprint folder structure:

- **`app_routes/`**: Next.js 13 App Router route configurations, server invite link validation, and member authorization gates.
- **`server_channels/`**: Community guild/server management, invite token generation, member role hierarchy (`ADMIN`, `MODERATOR`, `GUEST`), and categorized channels.
- **`realtime_chat/`**: WebSocket/Socket.IO message dispatch, message history hydration, inline message editing, and moderator deletion workflows.
- **`voice_video_rooms/`**: Room state management for audio/video channels, participant presence tracking, and active speaker/camera states.
- **`tests/`**: Automated test suite verifying server creation, role permissions, channel classification, real-time messaging lifecycle, and voice room coordination.

---

## 3. Core Functional Workflows

1. **Server Creation & Member Hierarchy**: Guild creation generates unique invite codes. The creator is assigned `ADMIN`. Members can be promoted to `MODERATOR` or stay `GUEST`.
2. **Channel Categorization**: Servers contain multiple channels categorized as `TEXT`, `AUDIO`, or `VIDEO`.
3. **Real-Time Chat & Moderation**: Members publish messages. Authors can edit their messages. Authors and Moderators/Admins can delete messages.
4. **Voice & Video Rooms**: Participants join and switch between audio/video rooms, toggling mic/camera states.

---

## 4. Verification & Testing

Run tests with:
```bash
npm test
```
