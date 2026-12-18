# State Model

The controller owns:
- `level`: active level index.
- `active`: a three-by-five boolean matrix describing bead positions.
- `moves`: number of bead toggles used in this attempt.
- `won` / `lost`: terminal state flags.
- `sound`: whether synthesized sound feedback is enabled.

Derived values include each column sum and remaining moves. Rendering reads state; input handlers update state and request a render.