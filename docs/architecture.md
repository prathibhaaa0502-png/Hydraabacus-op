# Architecture

Hydra Abacus is a dependency-free static web app.

- **HTML shell:** semantic landmarks, accessible status region, game board mount point, HUD, and result dialog.
- **CSS:** responsive grid layout, visual bead states, focus states, and mobile breakpoints.
- **Game controller:** a small closure in `game.js` owns level definitions and mutable game state.
- **Rendering:** the controller rebuilds the three column views from state and refreshes the HUD.
- **Input:** each bead button owns a click handler; global shortcuts handle reset and overlay dismissal.
- **Offline layer:** a small service worker caches the static app shell.

No server, account, or external API is required.