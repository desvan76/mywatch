import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import {
  STATUS_LABEL,
  STATUS_STYLE,
  type WatchEntry,
} from "../types/watchlist";
import { progressLabel } from "../utils/progress";
import ProgressBar from "./progressbar";
import ShowForm from "./showform";

interface ShowCardProps {
  entry: WatchEntry;
  onWatchNext: (id: string) => void;
  onToggleWatched: (id: string) => void;
  onCycleStatus: (id: string) => void;
  onRemove: (id: string) => void;
  onEditEntry: (entry: WatchEntry) => void;
}

export default function ShowCard({
  entry,
  onWatchNext,
  onToggleWatched,
  onCycleStatus,
  onRemove,
  onEditEntry,
}: ShowCardProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <Card className="overflow-hidden">
      {/* Poster Image */}
      <div className="aspect-2/3 w-full overflow-hidden bg-muted">
        {entry.posterUrl ? (
          <img
            src={entry.posterUrl}
            alt={entry.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-sm text-muted-foreground">No Poster</span>
          </div>
        )}
      </div>

      <CardHeader>
        <CardTitle className="line-clamp-1">
          <Link
            to={`/entry/${entry.id}`}
            className="hover:underline"
            title="Open details"
          >
            {entry.title}
          </Link>
        </CardTitle>

        <CardDescription>{progressLabel(entry)}</CardDescription>

        <CardAction>
          <button
            type="button"
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLE[entry.status]}`}
            onClick={() => onCycleStatus(entry.id)}
            title="Click to change status"
          >
            {STATUS_LABEL[entry.status]}
          </button>
        </CardAction>
      </CardHeader>

      <ProgressBar entry={entry} />

      <CardFooter className="justify-between gap-2">
        <div className="flex gap-2">
          {entry.kind === "series" ? (
          entry.status === "watched" ? (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onToggleWatched(entry.id)}
            >
              Watch again
            </Button>
          ) : (
            <Button
              size="sm"
              disabled={
                entry.totalEpisodes !== null &&
                entry.watchedEpisodes >= entry.totalEpisodes
              }
              onClick={() => onWatchNext(entry.id)}
            >
              Watched +1
            </Button>
          )
        ) : (
          <Button
            size="sm"
            variant={entry.status === "watched" ? "outline" : "default"}
            onClick={() => onToggleWatched(entry.id)}
          >
            {entry.status === "watched" ? "Watch again" : "Watched"}
          </Button>
        )}
        </div>

        <div className="flex gap-2">
          <Dialog open={editOpen} onOpenChange={setEditOpen}>
          <DialogTrigger asChild>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setEditOpen(true)}
            >
              Edit
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Edit Entry</DialogTitle>
              <DialogDescription>
                Update the details of this entry.
              </DialogDescription>
            </DialogHeader>

            <div className="max-h-[70vh] overflow-y-auto pr-1">
              <ShowForm
                initial={entry}
                onAdd={(updated) => {
                  onEditEntry(updated);
                  setEditOpen(false);
                }}
              />
            </div>
          </DialogContent>
        </Dialog>

          <Button
            size="sm"
            variant="destructive"
            onClick={() => setDeleteOpen(true)}
          >
            Delete
          </Button>
        </div>
      </CardFooter>

      {/* Delete Confirmation */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Entry</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete &quot;{entry.title}&quot;? This
              cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                onRemove(entry.id);
                setDeleteOpen(false);
              }}
            >
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
