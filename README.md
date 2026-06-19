# init-sudoku-mt5 — shared foundation

Generated deterministically by DevOps from the approved project-decomposition.

**Stack:** TypeScript (npm workspaces)
- install: `npm install`
- build: `npm run build`
- test: `npm test`

## Subsystems (one feature team each)
- **web-client** — Web Client: Browser SPA that renders an interactive 9x9 Sudoku board, allows difficulty selection, fetches puzzles from Puzzle Service, validates moves client-side, and posts completed results to Scores Service.
  - owns: packages/web/**
  - dependsOn: puzzle-service, scores-service
- **puzzle-service** — Puzzle Service: Stateless HTTP service that generates valid, uniquely-solvable Sudoku puzzles at three difficulty levels and validates submitted boards.
  - owns: packages/puzzle-service/**
  - dependsOn: none
- **scores-service** — Scores Service: HTTP service that persists completed-game results (player name, difficulty, time-to-solve) and serves a per-difficulty top-10 leaderboard.
  - owns: packages/scores-service/**
  - dependsOn: none

## Shared contracts
- packages/contracts
