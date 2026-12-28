export type Status = "planned" | "watching" | "watched";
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
  movieLink?: string;
}

export const STATUS_LABEL: Record<Status, string> = {
  planned: "Planned",
  watching: "Watching",
  watched: "Watched",
};

export const STATUS_STYLE: Record<Status, string> = {
  planned: "bg-muted text-muted-foreground",
  watching: "bg-primary/10 text-primary",
  watched: "bg-secondary text-secondary-foreground",
};

export const NEXT_STATUS: Record<Status, Status> = {
  planned: "watching",
  watching: "watched",
  watched: "planned",
};
