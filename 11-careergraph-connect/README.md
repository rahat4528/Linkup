# CareerGraph Connect: Professional Networking & Feed Portal

**Project Blueprint #69**  
**Strict Reference & Stack:** `github.com/CleverProgrammers/linkedin-clone`  
**Pipeline:** User Auth ➔ Profile & Experience Graph ➔ Real-Time Post Feed ➔ Likes & Connections

---

## 1. System Overview

CareerGraph Connect is a professional social networking and career graph platform modeled after LinkedIn. It provides persistent profile management, headline and experience graphing, a real-time chronological post feed with media support, post reactions/likes, threaded comments, and networking sidebar widgets delivering profile engagement metrics, trending topics, and bidirectional connection recommendations.

---

## 2. Architecture & Modules

The platform adheres strictly to the blueprint directory naming:

- **`auth_session/`**: User authentication, session tokens, security validation, and account credential management.
- **`profile_card/`**: Professional profiles, headline/title editing, experience and education history, skills endorsement graphing, and profile visitor metrics.
- **`feed_composer/`**: Rich post composition (text, media URLs, tags), chronological post aggregation, real-time reactions/likes counter, and threaded comments.
- **`network_sidebar/`**: 1st-degree connection recommendations, connection request approval/rejection workflows, and trending industry topic tags.
- **`tests/`**: Automated test suite validating auth sessions, profile graph updates, feed composition and reactions, and network connections.

---

## 3. Core Functional Workflows

1. **Authentication & Session**: Sign-in/up generating session tokens with user identity verification.
2. **Profile & Experience Graph**: Users configure avatar, headline (e.g. "Staff AI Engineer"), summary, and track connection counts.
3. **Feed Composer**: Create posts, attach media, query global feed, like/unlike posts, and append user comments.
4. **Network Sidebar**: Send connection invitations, approve requests, and compute networking suggestions.

---

## 4. Verification & Testing

Run tests with:
```bash
npm test
```
