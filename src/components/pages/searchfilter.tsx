import { Input } from "../ui/input";

interface SearchFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchFilter({ value, onChange }: SearchFilterProps) {
  // TODO: add a status filter (All / Planned / Watching / Completed) using the
  // shadcn Select component and a kind filter (All / Series / Movies).
  // Pass both filters up to the watchlist page the same way as `onChange`.
  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      <Input
        placeholder="Search titles..."
        className="max-w-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
