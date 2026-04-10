import { cn } from "@/lib/utils";
import { Search, X } from "lucide-react";
import { useState } from "react";

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  className?: string;
  "data-ocid"?: string;
}

export function SearchBar({
  placeholder = "Search subjects, notes, videos...",
  value,
  onChange,
  onSearch,
  className,
  "data-ocid": dataOcid,
}: SearchBarProps) {
  const [internal, setInternal] = useState("");
  const current = value !== undefined ? value : internal;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setInternal(v);
    onChange?.(v);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") onSearch?.(current);
  };

  const clear = () => {
    setInternal("");
    onChange?.("");
  };

  return (
    <div
      className={cn("relative flex items-center", className)}
      data-ocid={dataOcid}
    >
      <Search className="absolute left-4 w-4 h-4 text-muted-foreground pointer-events-none" />
      <input
        type="text"
        value={current}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={cn(
          "w-full pl-11 pr-10 py-3 rounded-xl text-sm font-body",
          "bg-white/5 border border-white/10 backdrop-blur-md",
          "text-foreground placeholder:text-muted-foreground",
          "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/40",
          "transition-all duration-200",
        )}
      />
      {current && (
        <button
          type="button"
          onClick={clear}
          className="absolute right-3 p-1 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Clear search"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
