import { useMemo } from "react";
import { Habit } from "@/context/AppContext";
import { cn } from "@/lib/utils";

interface HabitHeatmapProps {
  habit: Habit;
}

export function HabitHeatmap({ habit }: HabitHeatmapProps) {
  const weeks = useMemo(() => {
    const today = new Date();
    const cells: { date: string; done: boolean }[] = [];
    // Last 12 weeks (84 days)
    for (let i = 83; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      cells.push({ date: key, done: habit.completedDates.includes(key) });
    }
    // Chunk into weeks of 7
    const result: typeof cells[] = [];
    for (let i = 0; i < cells.length; i += 7) {
      result.push(cells.slice(i, i + 7));
    }
    return result;
  }, [habit.completedDates]);

  return (
    <div className="flex gap-1">
      {weeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-1">
          {week.map((cell) => (
            <div
              key={cell.date}
              title={cell.date}
              className={cn(
                "w-3 h-3 rounded-sm transition-colors",
                cell.done
                  ? "bg-primary/70"
                  : "bg-muted/60"
              )}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
