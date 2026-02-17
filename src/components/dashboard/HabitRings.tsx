import { useAppData } from "@/context/AppContext";

export function HabitRings() {
  const { habits } = useAppData();
  const today = new Date().toISOString().slice(0, 10);

  if (habits.length === 0) {
    return (
      <div className="glass rounded-xl p-5 space-y-3">
        <p className="text-sm font-medium text-muted-foreground">Habit Progress</p>
        <p className="text-sm text-muted-foreground/60 text-center py-4">
          No habits yet — create one to get started 🌱
        </p>
      </div>
    );
  }

  const colors = [
    "hsl(262, 40%, 55%)",
    "hsl(152, 30%, 55%)",
    "hsl(210, 50%, 60%)",
    "hsl(30, 60%, 60%)",
  ];

  return (
    <div className="glass rounded-xl p-5 space-y-4">
      <p className="text-sm font-medium text-muted-foreground">Habit Progress</p>
      <div className="flex gap-5 flex-wrap justify-center">
        {habits.slice(0, 4).map((habit, i) => {
          const done = habit.completedDates.includes(today);
          const streak = getStreak(habit.completedDates);
          const color = colors[i % colors.length];
          const pct = done ? 100 : 0;

          return (
            <div key={habit.id} className="flex flex-col items-center gap-2">
              <div className="relative h-16 w-16">
                <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                  <circle
                    cx="18" cy="18" r="15.5"
                    fill="none"
                    stroke="hsl(var(--muted))"
                    strokeWidth="3"
                  />
                  <circle
                    cx="18" cy="18" r="15.5"
                    fill="none"
                    stroke={color}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={`${pct * 0.9742} 97.42`}
                    className="transition-all duration-700"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-lg">
                  {habit.icon}
                </span>
              </div>
              <div className="text-center">
                <p className="text-xs font-medium truncate max-w-[72px]">{habit.name}</p>
                <p className="text-[10px] text-muted-foreground">{streak}d streak</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function getStreak(dates: string[]): number {
  if (dates.length === 0) return 0;
  const sorted = [...dates].sort().reverse();
  let streak = 0;
  const d = new Date();
  for (let i = 0; i < sorted.length; i++) {
    const expected = new Date(d);
    expected.setDate(expected.getDate() - i);
    if (sorted[i] === expected.toISOString().slice(0, 10)) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}
