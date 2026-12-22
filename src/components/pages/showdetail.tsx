import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "../ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "../ui/dialog";

import {
  STATUS_LABEL,
  type WatchEntry,
  type Episode,
} from "../types/watchlist";

import { progressLabel } from "../utils/progress";
import { loadEntries, saveEntries } from "../utils/storage";

import EpisodeForm from "./episodeform";
import EpisodeList from "./episodelist";
import ProgressBar from "./progressbar";

export default function ShowDetail() {
  const { id } = useParams<{ id: string }>();

  const [entries, setEntries] = useState<WatchEntry[]>(
    () => loadEntries() ?? []
  );

  const [open, setOpen] = useState(false);

  const entry = entries.find((item) => item.id === id);

const handleEditEpisode = (episode: Episode) => {
  const updatedEntries = entries.map((item) =>
    item.id === id
      ? {
          ...item,
          episodes: (item.episodes ?? []).map((ep) =>
            ep.number === episode.number ? episode : ep
          ),
        }
      : item
  );

  setEntries(updatedEntries);
  saveEntries(updatedEntries);
};

const handleDeleteEpisode = (number: number) => {
  const updatedEntries = entries.map((item) =>
    item.id === id
      ? {
          ...item,
          episodes: (item.episodes ?? []).filter(
            (ep) => ep.number !== number
          ),
        }
      : item
  );

  setEntries(updatedEntries);
  saveEntries(updatedEntries);
};

  const handleAddEpisode = (episode: Episode) => {
    const updatedEntries = entries.map((item) =>
      item.id === id
        ? {
            ...item,
            episodes: [...(item.episodes ?? []), episode],
          }
        : item
    );

    setEntries(updatedEntries);
    saveEntries(updatedEntries);
    setOpen(false);
  };

  return (
    
    <main className="min-h-screen bg-background p-6 text-foreground">
      <div className="mx-auto max-w-3xl space-y-6">

        <Link
          to="/"
          className="text-sm text-muted-foreground hover:underline"
        >
          &larr; Back to watchlist
        </Link>

        {entry ? (
          <Card className="overflow-hidden">

            {/* Poster */}
            {entry.posterUrl && (
              <div className="mx-auto mt-6 aspect-2/3 w-48 overflow-hidden rounded-lg">
                <img
                  src={entry.posterUrl}
                  alt={entry.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            {/* Title and Status */}
            <CardHeader>
              <CardTitle className="text-2xl">
                {entry.title}
              </CardTitle>

              <CardDescription>
                {progressLabel(entry)} &middot;{" "}
                {STATUS_LABEL[entry.status]}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">

              {/* Description */}
              {entry.description && (
                <div className="space-y-2">
                  <h2 className="text-lg font-semibold">
                    Description
                  </h2>

                  <p className="whitespace-pre-wrap text-sm text-muted-foreground">
                    {entry.description}
                  </p>
                </div>
              )}

              {/* Information */}
              <div className="space-y-2">
                <h2 className="text-lg font-semibold">
                  Information
                </h2>

                <p className="text-sm text-muted-foreground">
                  Type:{" "}
                  <span className="capitalize">
                    {entry.kind}
                  </span>
                </p>

                {entry.kind === "series" && (
                  <p className="text-sm text-muted-foreground">
                    Total episodes:{" "}
                    {entry.totalEpisodes ?? "Unknown"}
                  </p>
                )}
              </div>

              {/* Episode Section */}
              {entry.kind === "series" && (
                <>
                  {/* Episode Progress */}
                  <div className="space-y-4 border-t pt-4">
                    <h2 className="text-lg font-semibold">
                      Episode Progress
                    </h2>

                    <ProgressBar entry={entry} />
                  </div>

                  {/* Episode List */}
                  <div className="space-y-4 border-t pt-4">

                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold">
                        Episodes
                      </h2>

                      {/* Add Episode Popup */}
                      <Dialog
                        open={open}
                        onOpenChange={setOpen}
                      >
                        <DialogTrigger asChild>
                          <Button>
                            + Add Episode
                          </Button>
                        </DialogTrigger>

                        <DialogContent className="sm:max-w-md">
                          <DialogHeader>
                            <DialogTitle>
                              Add Episode
                            </DialogTitle>

                            <DialogDescription>
                              Add an episode title and watch link.
                            </DialogDescription>
                          </DialogHeader>

                          <EpisodeForm
                            nextNumber={
                              Math.max(
                                0,
                                ...(entry.episodes ?? []).map(
                                  (ep) => ep.number
                                )
                              ) + 1
                            }
                            onAddEpisode={handleAddEpisode}
                          />
                        </DialogContent>
                      </Dialog>
                    </div>

                    <EpisodeList
                      entry={entry}
                      onEditEpisode={handleEditEpisode}
                      onDeleteEpisode={handleDeleteEpisode}
                    />
                  </div>
                </>
              )}

            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>
                Entry not found
              </CardTitle>

              <CardDescription>
                No entry with id "{id}" was found.
              </CardDescription>
            </CardHeader>
          </Card>
        )}

      </div>
    </main>
  );
}