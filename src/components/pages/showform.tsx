import { useState, useRef } from "react";
import type { FormEvent, ChangeEvent } from "react";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

import type { Kind, WatchEntry } from "../types/watchlist";

interface ShowFormProps {
  onAdd: (entry: WatchEntry) => void;
}

export default function ShowForm({ onAdd }: ShowFormProps) {
  const [title, setTitle] = useState("");
  const [kind, setKind] = useState<Kind>("series");
  const [totalEpisodes, setTotalEpisodes] = useState("");
  const [posterUrl, setPosterUrl] = useState("");
  const [description, setDescription] = useState("");
  const [imageError, setImageError] = useState("");
  const [titleError, setTitleError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle image upload
  function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageError("Please select an image.");
      event.target.value = "";
      return;
    }

    if (file.size > 500 * 1024) {
      setImageError("Image must be smaller than 500 KB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setPosterUrl(reader.result as string);
      setImageError("");
    };

    reader.onerror = () => {
      setImageError("Failed to read image.");
    };

    reader.readAsDataURL(file);
  }

  // Remove image
  function handleRemoveImage() {
    setPosterUrl("");
    setImageError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  // Submit form
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      setTitleError("Title is required.");
      return;
    }

    setTitleError("");

    const raw = totalEpisodes.trim();

    let total: number | null = null;

    if (kind === "series") {
      const parsed = Number(raw);

      if (!Number.isFinite(parsed) || parsed < 1) return;

      total = Math.floor(parsed);
    }

    onAdd({
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim() || undefined,
      kind,
      posterUrl: posterUrl.trim() || undefined,
      totalEpisodes: total,
      watchedEpisodes: 0,
      status: "planned",
      episodes: [],
    });

    // Reset form
    setTitle("");
    setDescription("");
    setKind("series");
    setTotalEpisodes("");
    handleRemoveImage();
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Add a new entry</CardTitle>
        <CardDescription>
          Add a movie or TV series to your watchlist.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
          {/* Type */}
          <div className="space-y-1.5">
            <Label>Type</Label>

            <div className="flex gap-2">
              <Button
                type="button"
                size="sm"
                variant={kind === "series" ? "default" : "outline"}
                onClick={() => setKind("series")}
              >
                Series
              </Button>

              <Button
                type="button"
                size="sm"
                variant={kind === "movie" ? "default" : "outline"}
                onClick={() => setKind("movie")}
              >
                Movie
              </Button>
            </div>
          </div>

          {/* Title and Episodes */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex-1 space-y-1.5">
              <Label htmlFor="title">Title</Label>

              <Input
                id="title"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setTitleError("");
                }}
                placeholder="e.g. Andor, The Bear, Zootopia"
              />

              {titleError && (
                <p className="text-sm text-destructive">{titleError}</p>
              )}
            </div>

            {kind === "series" && (
              <div className="space-y-1.5 sm:w-48">
                <Label htmlFor="total">Total episodes</Label>

                <Input
                  id="total"
                  type="number"
                  min={1}
                  value={totalEpisodes}
                  onChange={(e) => setTotalEpisodes(e.target.value)}
                  placeholder="e.g. 24"
                  required
                />
              </div>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="description">
              Description
              <span className="ml-1 text-muted-foreground">(Optional)</span>
            </Label>

            <Textarea
              id="description"
              placeholder="Write a short description or synopsis..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-24 resize-y"
              maxLength={1000}
            />

            <p className="text-xs text-muted-foreground">
              {description.length}/1000 characters
            </p>
          </div>

          {/* Poster URL */}
          <div className="space-y-1.5">
            <Label htmlFor="posterUrl">
              Poster Image URL
              <span className="ml-1 text-muted-foreground">(Optional)</span>
            </Label>

            <Input
              id="posterUrl"
              type="url"
              placeholder="https://example.com/poster.jpg"
              value={posterUrl.startsWith("data:") ? "" : posterUrl}
              onChange={(e) => {
                setPosterUrl(e.target.value);
                setImageError("");

                if (fileInputRef.current) {
                  fileInputRef.current.value = "";
                }
              }}
            />
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />

            <span className="text-xs text-muted-foreground">OR</span>

            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Upload Poster */}
          <div className="space-y-1.5">
            <Label htmlFor="posterFile">
              Upload Poster{" "}
              <span className="ml-1 text-muted-foreground">(Optional)</span>
            </Label>

            <Input
              ref={fileInputRef}
              id="posterFile"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
            />

            <p className="text-xs text-muted-foreground">
              Maximum image size: 500 KB
            </p>

            {imageError && (
              <p className="text-sm text-destructive">{imageError}</p>
            )}
          </div>

          {/* Poster Preview */}
          {posterUrl && (
            <div className="space-y-2">
              <Label>Poster Preview</Label>

              <img
                src={posterUrl}
                alt="Poster preview"
                className="aspect-2/3 w-32 rounded-lg border object-cover"
              />

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleRemoveImage}
              >
                Remove Image
              </Button>
            </div>
          )}

          {/* Save */}
          <Button type="submit" className="w-full">
            Save
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
