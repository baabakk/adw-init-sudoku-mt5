// Shared contracts package — generated from project-decomposition.
// Teams import cross-subsystem types from "@init-sudoku-mt5/contracts".

// web-client exposes/consumes api "Puzzle Service API": GET /puzzle?difficulty=easy|medium|hard returns a valid puzzle board; POST /validate checks if a submitted board is correct.
// web-client exposes/consumes api "Scores Service API": POST /scores stores a completed-game result; GET /leaderboard?difficulty=easy|medium|hard returns top 10 scores by time-to-solve.
// web-client exposes/consumes shared-lib "Shared Contracts Package": TypeScript type definitions for all HTTP request and response payloads.
// puzzle-service exposes/consumes api "Puzzle Service API": GET /puzzle?difficulty=easy|medium|hard returns a valid puzzle board; POST /validate checks if a submitted board is correct.
// puzzle-service exposes/consumes shared-lib "Shared Contracts Package": TypeScript type definitions for all HTTP request and response payloads.
// scores-service exposes/consumes api "Scores Service API": POST /scores stores a completed-game result; GET /leaderboard?difficulty=easy|medium|hard returns top 10 scores by time-to-solve.
// scores-service exposes/consumes shared-lib "Shared Contracts Package": TypeScript type definitions for all HTTP request and response payloads.

/** Shared contract: packages/contracts (define the real shape here). */
export interface PackagesContracts {
  readonly _todo?: never;
}
