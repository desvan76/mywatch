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
  STATUS_LABEL,
  STATUS_STYLE,
  type WatchEntry,
} from "../types/watchlist";
import { progressLabel } from "../utils/progress";
import ProgressBar from "./progressbar";

interface ShowCardProps {
  entry: WatchEntry;
  onWatchNext: (id: string) => void;
  onToggleWatched: (id: string) => void;
  onCycleStatus: (id: string) => void;
  onRemove: (id: string) => void;
}

export default function ShowCard({
  entry,
  onWatchNext,
  onToggleWatched,
  onCycleStatus,
  onRemove,
}: ShowCardProps) {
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

      <CardFooter className="gap-2">
        {entry.kind === "series" ? (
          entry.status === "completed" ? (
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
            variant={entry.status === "completed" ? "outline" : "default"}
            onClick={() => onToggleWatched(entry.id)}
          >
            {entry.status === "completed" ? "Watch again" : "Watched"}
          </Button>
        )}

        <Button
          size="sm"
          variant="destructive"
          onClick={() => onRemove(entry.id)}
        >
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}
