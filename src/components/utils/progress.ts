import type { WatchEntry } from "../types/watchlist";

/**
 * Progress of an entry as a number between 0 and 100.
 * Series with a known total map watched/total to percent.
 */
export function progressPercent(entry: WatchEntry): number {
  if (entry.status === "watched") return 100;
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

/**
 * Keeps watch progress consistent after an entry or its episode total is
 * edited: watched count is capped at the total, and the status flips to
 * "watched" when the cap is reached (or back to "watching" when the total
 * is raised again above the watched count).
 */
export function normalizeProgress(entry: WatchEntry): WatchEntry {
  if (entry.kind !== "series" || entry.totalEpisodes === null) return entry;

  const watched = Math.min(entry.watchedEpisodes, entry.totalEpisodes);
  const finished = watched >= entry.totalEpisodes;

  const status: WatchEntry["status"] = finished
    ? "watched"
    : entry.status === "watched"
      ? "watching"
      : entry.status;

  return { ...entry, watchedEpisodes: watched, status };
}
