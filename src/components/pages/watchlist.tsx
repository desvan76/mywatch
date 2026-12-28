import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "../ui/button";
import { NEXT_STATUS, type WatchEntry } from "../types/watchlist";
import { loadEntries, saveEntries } from "../utils/storage";
import { normalizeProgress } from "../utils/progress";
import ShowCard from "./showcard";
import ShowForm from "./showform";
import SearchFilter from "./searchfilter";
import "../../index.css";

const DEFAULT_ENTRIES: WatchEntry[] = [
  {
    id: "1",
    title: "Avengers: Doomsday",
    kind: "movie",
    totalEpisodes: null,
    watchedEpisodes: 0,
    status: "watched",
    episodes: [],
  },
  {
    id: "2",
    title: "Dune 3",
    kind: "movie",
    totalEpisodes: null,
    watchedEpisodes: 0,
    status: "planned",
    episodes: [],
  },
  {
    id: "3",
    title: "Jujutsu Kaisen Season 3",
    kind: "series",
    totalEpisodes: 12,
    watchedEpisodes: 0,
    status: "planned",
    episodes: [],
  },
];

export default function Watchlist() {
  const [entries, setEntries] = useState<WatchEntry[]>(
    () => loadEntries() ?? DEFAULT_ENTRIES,
  );
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matches = entries.filter((entry) => {
      const matchesSearch = entry.title.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" || entry.status === statusFilter;

      return matchesSearch && matchesStatus;
    });

    return [...matches].sort((a, b) =>
      a.title.localeCompare(b.title, undefined, { sensitivity: "base" }),
    );
  }, [entries, search, statusFilter]);

  function addEntry(entry: WatchEntry) {
    setEntries((prev) => [...prev, entry]);
    setShowForm(false);
  }

  function watchNextEpisode(id: string) {
    setEntries((prev) =>
      prev.map((entry) => {
        if (entry.id !== id) return entry;
        const watched = entry.watchedEpisodes + 1;
        const finished =
          entry.totalEpisodes !== null && watched >= entry.totalEpisodes;
        return {
          ...entry,
          watchedEpisodes:
            entry.totalEpisodes !== null
              ? Math.min(watched, entry.totalEpisodes)
              : watched,
          status: finished ? "watched" : "watching",
        };
      }),
    );
  }

  function toggleWatched(id: string) {
    setEntries((prev) =>
      prev.map((entry) => {
        if (entry.id !== id) return entry;

        const done = entry.status === "watched";

        return {
          ...entry,
          watchedEpisodes: done
            ? 0
            : entry.kind === "movie"
              ? 1
              : entry.watchedEpisodes,
          status: done ? "planned" : "watched",
        };
      }),
    );
  }

  function cycleStatus(id: string) {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.id === id
          ? { ...entry, status: NEXT_STATUS[entry.status] }
          : entry,
      ),
    );
  }

  function removeEntry(id: string) {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  }

  function editEntry(updated: WatchEntry) {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.id === updated.id ? normalizeProgress(updated) : entry,
      ),
    );
  }

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    saveEntries(entries);
  }, [entries]);

  return (
    <main className="min-h-screen bg-background p-6 text-foreground">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">My Watch</h1>
            <p className="text-muted-foreground">
              Track whatever you watch &mdash; series, films, anything.
            </p>
          </div>
          <Button onClick={() => setShowForm((open) => !open)}>
            {showForm ? "Close" : "+ Add Entry"}
          </Button>
        </header>

        {showForm && <ShowForm onAdd={addEntry} />}

        <SearchFilter value={search} onChange={setSearch} />

        <div className="mb-6 flex flex-wrap gap-2">
          {[
            { label: "All", value: "all" },
            { label: "Planned", value: "planned" },
            { label: "Watching", value: "watching" },
            { label: "Watched", value: "watched" },
          ].map((filter) => (
            <Button
              key={filter.value}
              size="sm"
              variant={statusFilter === filter.value ? "default" : "outline"}
              onClick={() => setStatusFilter(filter.value)}
            >
              {filter.label}
            </Button>
          ))}
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((entry) => (
            <ShowCard
              key={entry.id}
              entry={entry}
              onWatchNext={watchNextEpisode}
              onToggleWatched={toggleWatched}
              onCycleStatus={cycleStatus}
              onRemove={removeEntry}
              onEditEntry={editEntry}
            />
          ))}
          {filtered.length === 0 && (
            <p className="text-muted-foreground">
              Nothing here yet. Add an entry or change your search.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
