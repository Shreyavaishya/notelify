import { JournalEntry } from "@/context/AppContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { format, parseISO } from "date-fns";

interface JournalTimelineProps {
  entries: JournalEntry[];
  search: string;
  onEdit: (entry: JournalEntry) => void;
  onDelete: (id: string) => void;
}

export function JournalTimeline({ entries, search, onEdit, onDelete }: JournalTimelineProps) {
  const filtered = entries.filter((e) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      e.content.toLowerCase().includes(q) ||
      e.tags.some((t) => t.includes(q)) ||
      e.mood.includes(q)
    );
  });

  if (filtered.length === 0) {
    return (
      <div className="glass rounded-xl p-8 text-center text-muted-foreground/60 text-sm">
        {search ? "No entries match your search." : "No journal entries yet — start writing above ✍️"}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {filtered.map((entry) => (
        <article key={entry.id} className="glass rounded-xl p-5 group transition-all hover:shadow-md">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              {entry.mood && <span className="text-lg">{entry.mood}</span>}
              <time className="text-xs text-muted-foreground">
                {format(parseISO(entry.createdAt), "MMM d, yyyy · h:mm a")}
              </time>
            </div>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onEdit(entry)}>
                <Pencil className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-destructive hover:text-destructive"
                onClick={() => onDelete(entry.id)}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <p className="text-sm whitespace-pre-wrap leading-relaxed">{entry.content}</p>

          {entry.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {entry.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-[10px] px-2 py-0">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
