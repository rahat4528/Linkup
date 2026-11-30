# TeamThread Pusher: Low-Latency Workplace Channel Messenger

**Project Blueprint #72**  
**Strict Reference & Stack:** `Pusher + Client App` (`github.com/pusher/slack-clone-client`)  
**Pipeline:** Workspace Login ➔ Pusher Channel Subscription ➔ Live Event Publishing ➔ Presence Indicators

---

## 1. System Overview

TeamThread Pusher is a low-latency workplace communication messenger inspired by Slack. Powered by Pusher real-time event broadcasting architecture, it integrates public and private channels, direct 1-on-1 messaging threads, user presence indicators (`online`, `offline`), typing indicators, and seamless channel message hydration on switch.

---

## 2. Architecture & Modules

The platform adheres strictly to the blueprint folder layout:

- **`pusher_client/`**: Pusher event dispatcher, private channel authentication, and socket event binding.
- **`workspace_channels/`**: Public and private channel directories, multi-channel sidebar state, and thread route management.
- **`presence_tracker/`**: Real-time user presence tracking (`online`, `offline`, `away`), active member rosters, and typing state debouncing.
- **`message_stream/`**: Message persistence, event publishing, and historical message hydration on channel mount.
- **`tests/`**: Automated test suite verifying channel subscriptions, presence updates, typing events, and message stream hydration.

---

## 3. Core Functional Workflows

1. **Workspace Login & Channel Auth**: Members authenticate and subscribe to authorized presence and message channels.
2. **Multi-Channel Navigation**: Users switch between `#general`, `#engineering`, and direct user threads.
3. **Presence & Typing Broadcasts**: User keystrokes emit `client-typing` events, and socket connections update presence indicators.
4. **History Hydration**: On channel select, cached message history is loaded before live stream events arrive.

---

## 4. Verification & Testing

Run tests with:
```bash
npm test
```
