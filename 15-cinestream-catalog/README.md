# CineStream Catalog: Subscription On-Demand Movie Portal

**Project Blueprint #73**  
**Strict Reference & Stack:** `github.com/karlhadwen/netflix-clone`  
**Pipeline:** Auth & Profile Gate ➔ Genre-Categorized Browse Rows ➔ Title Modal Preview ➔ Video Player

---

## 1. System Overview

CineStream Catalog is an on-demand streaming entertainment portal inspired by Netflix. It incorporates user authentication with a multi-profile selection gate (e.g., standard profiles vs. Kids profile with maturity rating gating), genre-categorized browse carousels, responsive title search, hero billboard banners, and an interactive playback modal preview engine.

---

## 2. Architecture & Modules

The platform adheres strictly to the blueprint folder layout:

- **`auth_profiles/`**: Account sign-up/in, session management, and multi-profile avatar selector gate with maturity rating enforcement (`G`, `PG-13`, `R`, `NC-17`).
- **`catalog_rows/`**: Categorized movie and series metadata grouped into curated rows (`Trending Now`, `Action & Sci-Fi`, `Top Rated`, `Originals`).
- **`search_filter/`**: Instant live query engine matching title, cast, and genres with maturity filters.
- **`video_modal/`**: Modal preview controller managing playback duration, resume checkpoints, synopsis overlays, and HD stream playback state.
- **`tests/`**: Automated test suite verifying profile gate, genre carousels, search queries, and playback session initialization.

---

## 3. Core Functional Workflows

1. **Profile Gate**: User signs in and selects one of multiple profiles under their subscription. Kids profiles automatically filter out content rated above `PG`.
2. **Catalog Rows**: Fetch horizontally scrollable rows partitioned by genre taxonomy.
3. **Search & Filter**: Real-time filtering matching keywords against title and tags.
4. **Video Modal**: Clicking any card opens a playback modal with stream controls, current timestamp tracking, and related titles.

---

## 4. Verification & Testing

Run tests with:
```bash
npm test
```
