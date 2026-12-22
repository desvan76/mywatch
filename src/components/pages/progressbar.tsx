import { progressPercent } from "../utils/progress";
import type { WatchEntry } from "../types/watchlist";

interface ProgressBarProps {
  entry: WatchEntry;
}

export default function ProgressBar({ entry }: ProgressBarProps) {
  const percent = progressPercent(entry);

  return (
    <div className="mt-2">
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label={`Progress: ${percent}%`}
      >
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{percent}%</p>
    </div>
  );
}
