# NEXUS — The Private Chess Club

Static, presentation-only UI. All decorative scene backgrounds are real raster image files stored in this repository; the interface does not draw the chess scene with SVG or CSS shapes.

## Embedded image assets
- `assets/img/nexus-hero.webp` — supplied blue moon / crowned king / chessboard scene used as the main hero and sidebar background.
- `assets/img/ui/q-ai.webp`, `q-online.webp`, and `puzzle.webp` — photographic activity-card backgrounds.
- `assets/img/ui/hist.webp`, `achv.webp`, and `prof.webp` — photographic lower-panel backgrounds.

No chess engine, authentication, game logic, or working navigation is implemented in this phase.

## Run locally
Open `index.html` in a browser.

## Deploy
GitHub Actions publishes the repository root to GitHub Pages on pushes to `main`.
