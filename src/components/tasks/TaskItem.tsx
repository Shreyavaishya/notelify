import { useState } from "react";
import { Task } from "@/context/AppContext";
import { CheckCircle2, Circle, GripVertical, Pencil, Trash2, CalendarDays } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { format, parseISO } from "date-fns";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onDragStart: (e: React.DragEvent, id: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, id: string) => void;
}

const priorityConfig: Record<string, { label: string; className: string }> = {
  high: { label: "High", className: "bg-destructive/15 text-destructive border-destructive/30" },
  medium: { label: "Med", className: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30" },
  low: { label: "Low", className: "bg-accent/30 text-accent-foreground border-accent/50" },
};

export function TaskItem({ task, onToggle, onEdit, onDelete, onDragStart, onDragOver, onDrop }: TaskItemProps) {
  const [completing, setCompleting] = useState(false);

  const handleToggle = () => {
    if (!task.completed) {
      setCompleting(true);
      setTimeout(() => {
        onToggle(task.id);
        setCompleting(false);
      }, 400);
    } else {
      onToggle(task.id);
    }
  };

  const p = priorityConfig[task.priority];

  return (
    <li
      draggable={!task.completed}
      onDragStart={(e) => onDragStart(e, task.id)}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, task.id)}
      className={cn(
        "glass rounded-xl px-4 py-3 flex items-center gap-3 group transition-all duration-300 cursor-grab active:cursor-grabbing",
        completing && "scale-95 opacity-50",
        task.completed && "opacity-60"
      )}
    >
      <GripVertical className="h-4 w-4 text-muted-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />

      <button onClick={handleToggle} className="shrink-0 transition-colors hover:text-primary">
        {task.completed || completing ? (
          <CheckCircle2 className="h-5 w-5 text-primary" />
        ) : (
          <Circle className="h-5 w-5 text-muted-foreground" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p className={cn("text-sm font-medium truncate", task.completed && "line-through text-muted-foreground")}>
          {task.title}
        </p>
        {task.dueDate && (
          <span className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
            <CalendarDays className="h-3 w-3" />
            {format(parseISO(task.dueDate), "MMM d")}
          </span>
        )}
      </div>

      <Badge variant="outline" className={cn("text-[10px] px-1.5 py-0 h-5 shrink-0", p.className)}>
        {p.label}
      </Badge>

      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onEdit(task)}>
          <Pencil className="h-3.5 w-3.5" />
        </Button>
        <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" onClick={() => onDelete(task.id)}>
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </li>
  );
}
