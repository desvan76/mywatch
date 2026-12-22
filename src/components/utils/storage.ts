import type { WatchEntry } from "../types/watchlist";

const STORAGE_KEY = "my-watch:entries";

export function loadEntries(): WatchEntry[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    // Basic shape check; the page falls back to defaults when this fails.
    if (!Array.isArray(parsed)) return null;
    return parsed as WatchEntry[];
  } catch {
    return null;
  }
}

export function saveEntries(entries: WatchEntry[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

// TODO: add a clearEntries() helper and think about migrations:
// bump STORAGE_KEY to "my-watch:entries:v2" and merge old data when the
// WatchEntry shape changes (e.g. adding notes or rating fields).
