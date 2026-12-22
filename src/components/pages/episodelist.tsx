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
import AddEpisodeForm from "./episodeform";

interface EpisodeListProps {
  entry: WatchEntry;
  onEditEpisode: (episode: Episode) => void;
  onDeleteEpisode: (number: number) => void;
}

export default function EpisodeList({
  entry,
  onEditEpisode,
  onDeleteEpisode,
}: EpisodeListProps) {
  const [editing, setEditing] = useState<Episode | null>(null);
  const [deleting, setDeleting] = useState<Episode | null>(null);

  const episodes = entry.episodes ?? [];

  return (
    <div className="space-y-3">
      {episodes.length === 0 && (
        <p className="text-sm text-muted-foreground">
          No episodes added yet.
        </p>
      )}

      {episodes.map((episode) => (
        <Card key={episode.number}>
          <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">
                Episode {episode.number}
              </p>

              <p className="text-sm text-muted-foreground">
                {episode.title}
              </p>

              {episode.link && (
                <a
                  href={episode.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary underline"
                >
                  Watch Episode ↗
                </a>
              )}
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditing(episode)}
              >
                Edit
              </Button>

              <Button
                variant="destructive"
                size="sm"
                onClick={() => setDeleting(episode)}
              >
                Delete
              </Button>
            </div>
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

      {/* Delete Confirmation */}
      <Dialog
        open={deleting !== null}
        onOpenChange={(open) => {
          if (!open) setDeleting(null);
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Episode</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete episode{" "}
              {deleting?.number}? This cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setDeleting(null)}
            >
              Cancel
            </Button>

            <Button
              variant="destructive"
              onClick={() => {
                if (!deleting) return;
                onDeleteEpisode(deleting.number);
                setDeleting(null);
              }}
            >
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}