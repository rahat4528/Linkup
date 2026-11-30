# PulseChat MERN: Full-Stack Instant Messaging Workspace

**Project Blueprint #71**  
**Strict Reference & Stack:** `MERN Stack` — MongoDB, Express, React, Node.js (`github.com/CleverProgrammers/whatsapp-mern`)  
**Pipeline:** React Chat Client ➔ Express/Node REST API ➔ MongoDB Message Store ➔ Real-Time Sync Stream

---

## 1. System Overview

PulseChat is an instant messaging workspace modeled after WhatsApp Web. Built with the MERN paradigm, it couples persistent document schemas for chat rooms and messages with a real-time change stream simulation engine. Users navigate a split-pane interface with room search filtering, active chat conversations, live delivery state indicators (`SENT`, `DELIVERED`, `READ`), and instant message dispatch.

---

## 2. Architecture & Modules

The platform adheres strictly to the blueprint folder layout:

- **`mongo_models/`**: Document schemas for chat rooms (participants, last message, timestamps) and message documents (roomId, sender, body, delivery status, timestamp).
- **`express_api/`**: RESTful API endpoints for room creation, room listing, message queries, and message dispatch.
- **`react_chat_ui/`**: State management for split-pane UI, conversation list filtering, active room selection, and message input buffering.
- **`realtime_sync/`**: Change-stream event bus simulating live MongoDB change streams, broadcasting `INSERT` and `UPDATE` events to connected subscribers.
- **`tests/`**: Automated test suite verifying document schemas, REST endpoints, change-stream broadcast delivery, and delivery receipt state transitions.

---

## 3. Core Functional Workflows

1. **Document Modeling**: Normalized collections for ChatRooms and Messages with ISO timestamps.
2. **Change Stream Synchronization**: When a message is saved, the change stream bus broadcasts an `insert` event to all subscribers listening to `roomId`.
3. **Split-Pane Chat State**: Filter rooms by participant name, select active room, send message, and reflect real-time delivery ticks.
4. **Delivery Receipts**: Transition message delivery state: `SENT` ➔ `DELIVERED` ➔ `READ`.

---

## 4. Verification & Testing

Run tests with:
```bash
npm test
```
