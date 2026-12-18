# Game Design: Hydra Abacus

## Premise
The player is a field operator restoring flow through braided delta aqueducts. A ledger locks until all three abacus columns match their target sums.

## Core loop
1. Read the target sum for each column.
2. Select a combination of beads by sliding them across the rod.
3. Watch the live sum and remaining move budget.
4. Match every target to unlock the level, or reset after the budget is exhausted.

## Levels
- **Level 1 — Starter Channel:** targets 6, 8, 10; 18 moves.
- **Level 2 — Split-Lane Delta:** targets 9, 12, 14; 23 moves.

## Feedback
Active beads move to the right and change color. Correct sums turn cyan. The HUD updates the move meter and ledger status immediately. Win and loss states use a modal result panel.