import { Plus, CheckSquare, BookOpen, Repeat } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

export function FloatingActionButton() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const actions = [
    { icon: CheckSquare, label: "New Task", path: "/tasks" },
    { icon: BookOpen, label: "New Entry", path: "/journal" },
    { icon: Repeat, label: "New Habit", path: "/habits" },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col-reverse items-end gap-2">
      {open &&
        actions.map((a, i) => (
          <button
            key={a.label}
            onClick={() => { navigate(a.path); setOpen(false); }}
            className={cn(
              "flex items-center gap-2 glass-strong rounded-full pl-4 pr-5 py-2.5 shadow-lg",
              "animate-scale-in hover:scale-105 transition-transform"
            )}
            style={{ animationDelay: `${i * 50}ms`, animationFillMode: "both" }}
          >
            <a.icon className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">{a.label}</span>
          </button>
        ))}
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-xl",
          "flex items-center justify-center transition-transform duration-200",
          "hover:scale-105 active:scale-95",
          open && "rotate-45"
        )}
      >
        <Plus className="h-6 w-6" />
      </button>
    </div>
  );
}
