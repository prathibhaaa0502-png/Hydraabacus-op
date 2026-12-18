# Hydra Abacus — G1134

A browser-based 2D action-puzzle inspired by the supplied game brief. Balance three abacus column sums before the move budget runs out.

## Run locally
Open `index.html` in a modern browser. No build step, package manager, or external dependency is required. For service-worker support, serve the folder with any static HTTP server.

## Play
- Click/tap a bead to slide it to the right; click it again to return it.
- Each bead has a value. Match each column's target sum.
- Every slide uses one move.
- Complete Level 1 to unlock the Level 2 challenge. Reset at any time.
- Use the sound toggle to mute/unmute feedback tones.

## Project files
- `index.html` — accessible game shell and HUD.
- `styles.css` — responsive visual design.
- `game.js` — levels, board rendering, input, scoring, and win/lose states.
- `docs/` — design, controls, architecture, and QA notes.
- `assets/favicon.svg` — lightweight app mark.
- `sw.js` and `manifest.webmanifest` — optional install/offline support.

## Game brief
Genre: Action-Puzzle · Difficulty: Medium · Mechanic: confluent-canal abacus. Two distinct playable levels, keyboard/mouse-friendly interface, move budget, restart, and clear result states.