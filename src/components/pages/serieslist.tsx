import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../ui/dialog";
import type { Episode, WatchEntry } from "../types/watchlist";
import AddEpisodeForm from "./seriesform";

interface EpisodeListProps {
  entry: WatchEntry;
  onEditEpisode: (episode: Episode) => void;
}

export default function EpisodeList({
  entry,
  onEditEpisode,
}: EpisodeListProps) {
  const [editing, setEditing] = useState<Episode | null>(null);

  const episodes = entry.episodes ?? [];

  return (
    <div className="space-y-3">
      {episodes.length === 0 && (
        <p className="text-sm text-muted-foreground">No episodes added yet.</p>
      )}
      {episodes.map((episode) => (
        <Card key={episode.number}>
          <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">Episode {episode.number}</p>
              <p className="text-sm text-muted-foreground">{episode.title}</p>
              {episode.link ? (
                <a
                  href={episode.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary underline"
                >
                  Link Here ↗
                </a>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No link added yet.
                </p>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEditing(episode)}
            >
              Edit
            </Button>
          </CardContent>
        </Card>
      ))}
      {/* Edit Episode */}
      <Dialog
        open={editing !== null}
        onOpenChange={(open) => {
          if (!open) setEditing(null);
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Episode</DialogTitle>
            <DialogDescription>
              Update the episode title and watch URL.
            </DialogDescription>
          </DialogHeader>
          {editing && (
            <AddEpisodeForm
              key={editing.number}
              nextNumber={editing.number}
              initialEpisode={editing}
              onAddEpisode={(updated) => {
                onEditEpisode(updated);
                setEditing(null);
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
