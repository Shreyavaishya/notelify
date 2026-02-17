interface StatsCardsProps {
  tasksCompleted: number;
  habitStreak: number;
  journalCount: number;
}

export function StatsCards({ tasksCompleted, habitStreak, journalCount }: StatsCardsProps) {
  const stats = [
    { label: "Tasks Done", value: tasksCompleted.toString(), emoji: "✅" },
    { label: "Best Streak", value: `${habitStreak}d`, emoji: "🔥" },
    { label: "Journal Entries", value: journalCount.toString(), emoji: "📝" },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="glass rounded-xl p-4 space-y-1 animate-fade-in"
          style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
        >
          <span className="text-xl">{stat.emoji}</span>
          <p className="text-2xl font-bold">{stat.value}</p>
          <p className="text-xs text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
