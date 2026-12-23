import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import type { Episode } from "../types/watchlist";

interface AddEpisodeFormProps {
  nextNumber: number;
  onAddEpisode: (episode: Episode) => void;
  initialEpisode?: Episode;
}

export default function AddEpisodeForm({
  nextNumber,
  onAddEpisode,
  initialEpisode,
}: AddEpisodeFormProps) {
  const [title, setTitle] = useState(initialEpisode?.title ?? "");
  const [link, setLink] = useState(initialEpisode?.link ?? "");
  const [titleError, setTitleError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      setTitleError("Episode title is required.");
      return;
    }

    setTitleError("");

    const episode: Episode = {
      number: initialEpisode?.number ?? nextNumber,
      title: title.trim(),
      link: link.trim(),
    };

    onAddEpisode(episode);
    setTitle("");
    setLink("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="space-y-2">
        <Label htmlFor="episode-number">Episode Number</Label>
        <Input
          id="episode-number"
          value={initialEpisode?.number ?? nextNumber}
          disabled
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="episode-title">Episode Title</Label>
        <Input
          id="episode-title"
          placeholder="Enter episode title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setTitleError("");
          }}
        />
        {titleError && (
          <p className="text-sm text-destructive">{titleError}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="episode-link">Watch URL</Label>
        <Input
          id="episode-link"
          type="url"
          placeholder="https://..."
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />
      </div>

      <Button type="submit" className="w-full">
        {initialEpisode ? "Save Changes" : "+ Add Episode"}
      </Button>
    </form>
  );
}
