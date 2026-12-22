import type { WatchEntry } from "../types/watchlist";

/**
 * Progress of an entry as a number between 0 and 100.
 * Series with a known total map watched/total to percent.
 */
export function progressPercent(entry: WatchEntry): number {
  if (entry.status === "completed") return 100;
  if (entry.kind === "movie") return entry.watchedEpisodes > 0 ? 100 : 0;
  if (entry.totalEpisodes === null || entry.totalEpisodes < 1) return 0;
  return Math.round((entry.watchedEpisodes / entry.totalEpisodes) * 100);
}

/**
 * Short human label for the card, e.g. "3 / 10 episodes" or "Movie".
 */
export function progressLabel(entry: WatchEntry): string {
  if (entry.kind === "movie") return "Movie";
  if (entry.totalEpisodes !== null) {
    return `${entry.watchedEpisodes} / ${entry.totalEpisodes} episodes`;
  }
  return `${entry.watchedEpisodes} watched`;
}

// TODO: add a summary helper for the watchlist header, e.g.
// total entries, completed count, and series in progress.
