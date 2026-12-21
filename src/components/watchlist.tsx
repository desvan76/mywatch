import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "./ui/select";
import "../index.css";

export default function Watchlist() {
  return (
    <main className="watchlist">
      <div className="watchlist-container">
        <header className="watchlist-header">
          <div className="watchlist-heading">
            <h1>My Watch List</h1>
            <p>Track your movie watch progress.</p>
          </div>

          <Button>+ Add Anime</Button>
        </header>

        <div className="watchlist-toolbar">
          <Input placeholder="Search movies..." />

          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="watching">Watching</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="planned">Plan to Watch</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <section className="watchlist-grid">
          {/* Movie cards will go here */}
        </section>
      </div>
    </main>
  );
}