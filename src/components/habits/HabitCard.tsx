import { useState, useMemo } from "react";
import { Habit } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Flame, PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";
import { HabitHeatmap } from "./HabitHeatmap";

interface HabitCardProps {
  habit: Habit;
  onToggleToday: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
}

function getStreak(dates: string[]): number {
  if (dates.length === 0) return 0;
  const sorted = [...dates].sort().reverse();
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

  if (sorted[0] !== today && sorted[0] !== yesterday) return 0;

  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1]);
    const curr = new Date(sorted[i]);
    const diff = (prev.getTime() - curr.getTime()) / 86400000;
    if (diff === 1) streak++;
    else break;
  }
  return streak;
}

const milestones = [7, 14, 21, 30, 50, 100];

export function HabitCard({ habit, onToggleToday, onEdit, onDelete }: HabitCardProps) {
  const today = new Date().toISOString().slice(0, 10);
  const doneToday = habit.completedDates.includes(today);
  const streak = useMemo(() => getStreak(habit.completedDates), [habit.completedDates]);
  const [celebrating, setCelebrating] = useState(false);

  const isMilestone = milestones.includes(streak) && doneToday;

  const handleToggle = () => {
    onToggleToday(habit.id);
    // If checking in and the new streak would be a milestone, celebrate
    if (!doneToday) {
      const newStreak = getStreak([...habit.completedDates, today]);
      if (milestones.includes(newStreak)) {
        setCelebrating(true);
        setTimeout(() => setCelebrating(false), 2000);
      }
    }
  };

  // Ring progress: days completed in last 7
  const last7 = useMemo(() => {
    let count = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      if (habit.completedDates.includes(d.toISOString().slice(0, 10))) count++;
    }
    return count;
  }, [habit.completedDates]);

  const pct = (last7 / 7) * 100;
  const circumference = 2 * Math.PI * 28;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className={cn(
      "glass rounded-xl p-5 group transition-all relative overflow-hidden",
      celebrating && "ring-2 ring-primary/50"
    )}>
      {/* Celebration overlay */}
      {celebrating && (
        <div className="absolute inset-0 flex items-center justify-center bg-primary/10 backdrop-blur-sm animate-fade-in z-10">
          <div className="flex flex-col items-center gap-2 animate-scale-in">
            <PartyPopper className="h-10 w-10 text-primary" />
            <p className="text-sm font-semibold text-primary">{streak}-day streak! 🎉</p>
          </div>
        </div>
      )}

      <div className="flex items-center gap-4">
        {/* Progress ring */}
        <button onClick={handleToggle} className="relative shrink-0">
          <svg width="68" height="68" className="-rotate-90">
            <circle cx="34" cy="34" r="28" fill="none" strokeWidth="4" className="stroke-muted/40" />
            <circle
              cx="34" cy="34" r="28"
              fill="none"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="stroke-primary transition-all duration-500"
            />
          </svg>
          <span className={cn(
            "absolute inset-0 flex items-center justify-center text-2xl transition-transform",
            doneToday && "scale-110"
          )}>
            {habit.icon}
          </span>
          {doneToday && (
            <span className="absolute -bottom-0.5 -right-0.5 bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold">
              ✓
            </span>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm truncate">{habit.name}</p>
          <div className="flex items-center gap-2 mt-1">
            {streak > 0 && (
              <span className="flex items-center gap-1 text-xs text-primary font-medium">
                <Flame className="h-3.5 w-3.5" /> {streak} day{streak !== 1 ? "s" : ""}
              </span>
            )}
            <span className="text-xs text-muted-foreground">{last7}/7 this week</span>
          </div>
        </div>

        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onEdit(habit)}>
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" onClick={() => onDelete(habit.id)}>
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Heatmap */}
      <div className="mt-4 overflow-x-auto">
        <HabitHeatmap habit={habit} />
      </div>
    </div>
  );
}
