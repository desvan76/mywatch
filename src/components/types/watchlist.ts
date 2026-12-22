export type Status = "planned" | "watching" | "completed";
export type Kind = "movie" | "series";

export interface Episode {
  number: number;
  title: string;
  link: string;
}

export interface WatchEntry {
  id: string;
  title: string;
  posterUrl?: string;
  description?: string;
  kind: Kind;
  totalEpisodes: number | null;
  watchedEpisodes: number;
  status: Status;
  episodes: Episode[];
}

export const STATUS_LABEL: Record<Status, string> = {
  planned: "Planned",
  watching: "Watching",
  completed: "Completed",
};

export const STATUS_STYLE: Record<Status, string> = {
  planned: "bg-muted text-muted-foreground",
  watching: "bg-primary/10 text-primary",
  completed: "bg-secondary text-secondary-foreground",
};

export const NEXT_STATUS: Record<Status, Status> = {
  planned: "watching",
  watching: "completed",
  completed: "planned",
};


// TODO: extend WatchEntry with notes, rating, genre, or a poster image URL
// once the detail page needs more than the basics above.
