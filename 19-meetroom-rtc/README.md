# MeetRoom RTC: Live Multi-Participant Video Conferencing Suite

**Project Blueprint #77**  
**Strict Reference & Stack:** `WebRTC / Zoom Clone Architecture` (`github.com/CleverProgrammers/zoom-clone`)  
**Pipeline:** Unique Room URL Generation ➔ Media Stream Capture ➔ Peer-to-Peer Signaling ➔ Dynamic Video Grid

---

## 1. System Overview

MeetRoom RTC is a multi-participant real-time video conferencing application inspired by Zoom. It provides instant room generation with shareable meeting UUIDs, WebRTC peer-to-peer signaling state management (offer, answer, ICE candidate routing), responsive dynamic video grid layouts that adjust as participants join or leave, call control toggles (audio mute, camera stop/start, screen share), and in-meeting live text chat.

---

## 2. Architecture & Modules

The platform adheres strictly to the blueprint folder layout:

- **`signaling_server/`**: Room session registry, UUID room generator, and WebRTC signaling exchange events (`user-joined`, `user-left`, `signal-offer`, `signal-answer`, `signal-ice`).
- **`peer_connections/`**: Mesh peer connection coordinator managing active peer connections per participant, track negotiation, and stream binding.
- **`video_grid_ui/`**: Responsive video grid layout calculator optimizing tile dimensions (e.g., $1 \times 1$, $1 \times 2$, $2 \times 2$, $3 \times 3$) and active speaker highlighting.
- **`call_controls/`**: Mute/unmute microphone, enable/disable camera, screen sharing toggle, in-room real-time chat broadcast, and graceful meeting disconnect teardown.
- **`tests/`**: Automated test suite verifying room creation, signaling handshakes, grid layout calculations, call controls, and participant disconnects.

---

## 3. Core Functional Workflows

1. **Room Creation**: Host generates unique room UUID and joins as room initiator.
2. **Peer Signaling**: When peer joins, signaling server exchanges SDP offers, answers, and ICE candidates to establish mesh connectivity.
3. **Dynamic Video Grid**: Grid recalculates column and row counts based on current participant count $N$.
4. **Call Controls & Teardown**: Controls toggle local media tracks; disconnect safely tears down peer connections and removes participant tiles.

---

## 4. Verification & Testing

Run tests with:
```bash
npm test
```
