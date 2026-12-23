import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

interface AddMovieLinkFormProps {
  initialLink?: string;
  onSaveLink: (link: string) => void;
}

export default function AddMovieLinkForm({
  initialLink,
  onSaveLink,
}: AddMovieLinkFormProps) {
  const [link, setLink] = useState(initialLink ?? "");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onSaveLink(link.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="space-y-2">
        <Label htmlFor="movie-link">Watch URL</Label>
        <Input
          id="movie-link"
          type="url"
          placeholder="https://..."
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />
      </div>

        <Button type="submit" className="w-full">
          {initialLink ? "Save Changes" : "+ Add Link"}
        </Button>
    </form>
  );
}
