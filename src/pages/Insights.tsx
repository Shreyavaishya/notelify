import { useMemo } from "react";
import { useAppData } from "@/context/AppContext";
import { AnimatedPage } from "@/components/AnimatedPage";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area,
} from "recharts";
import { CheckCircle2, BookOpen, Flame, TrendingUp } from "lucide-react";
import {
  format, subDays, startOfWeek, endOfWeek, eachDayOfInterval,
  eachWeekOfInterval, subWeeks,
} from "date-fns";

const MOOD_MAP: Record<string, number> = {
  "😊": 5, "😌": 4, "🤔": 3, "😐": 3, "😴": 2, "😤": 1, "😢": 1, "🔥": 5,
};

const PIE_COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--accent))",
  "hsl(142 71% 45%)",
  "hsl(38 92% 50%)",
  "hsl(280 67% 55%)",
  "hsl(200 80% 50%)",
];

const Insights = () => {
  const { tasks, journal, habits, moods } = useAppData();
  const today = new Date();

  // --- Weekly productivity (tasks completed per week, last 8 weeks) ---
  const weeklyProductivity = useMemo(() => {
    const weeks = eachWeekOfInterval(
      { start: subWeeks(today, 7), end: today },
      { weekStartsOn: 0 }
    );
    return weeks.map((weekStart) => {
      const weekEnd = endOfWeek(weekStart);
      const completed = tasks.filter((t) => {
        if (!t.completed) return false;
        const d = new Date(t.createdAt);
        return d >= weekStart && d <= weekEnd;
      }).length;
      return { week: format(weekStart, "MMM d"), completed };
    });
  }, [tasks, today]);

  // --- Mood trend (last 30 days) ---
  const moodTrend = useMemo(() => {
    const last30 = eachDayOfInterval({ start: subDays(today, 29), end: today });
    return last30.map((day) => {
      const key = format(day, "yyyy-MM-dd");
      const entry = moods.find((m) => m.date === key);
      return {
        date: format(day, "MMM d"),
        score: entry ? (MOOD_MAP[entry.mood] ?? 3) : null,
      };
    });
  }, [moods, today]);

  // --- Habit completion rates ---
  const habitRates = useMemo(() => {
    if (habits.length === 0) return [];
    const last30 = 30;
    return habits.map((h) => {
      const recent = h.completedDates.filter((d) => {
        const diff = (today.getTime() - new Date(d).getTime()) / 86400000;
        return diff <= last30;
      }).length;
      return { name: h.name, rate: Math.round((recent / last30) * 100) };
    });
  }, [habits, today]);

  // --- Journal stats ---
  const journalStats = useMemo(() => {
    const last30 = eachDayOfInterval({ start: subDays(today, 29), end: today });
    return last30.map((day) => {
      const key = format(day, "yyyy-MM-dd");
      const dayEntries = journal.filter((j) => j.createdAt.slice(0, 10) === key);
      const words = dayEntries.reduce((sum, j) => sum + j.content.split(/\s+/).filter(Boolean).length, 0);
      return { date: format(day, "MMM d"), words };
    });
  }, [journal, today]);

  // --- Summary cards ---
  const totalCompleted = tasks.filter((t) => t.completed).length;
  const totalEntries = journal.length;
  const currentStreak = useMemo(() => {
    if (habits.length === 0) return 0;
    let streak = 0;
    for (let i = 0; i < 365; i++) {
      const d = format(subDays(today, i), "yyyy-MM-dd");
      const anyDone = habits.some((h) => h.completedDates.includes(d));
      if (anyDone) streak++;
      else break;
    }
    return streak;
  }, [habits, today]);
  const totalWords = journal.reduce((s, j) => s + j.content.split(/\s+/).filter(Boolean).length, 0);

  const statCards = [
    { icon: CheckCircle2, label: "Tasks done", value: totalCompleted, color: "text-blue-500" },
    { icon: BookOpen, label: "Journal entries", value: totalEntries, color: "text-amber-500" },
    { icon: Flame, label: "Day streak", value: currentStreak, color: "text-emerald-500" },
    { icon: TrendingUp, label: "Words written", value: totalWords.toLocaleString(), color: "text-purple-500" },
  ];

  return (
    <AnimatedPage className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight mb-1">Insights</h1>
        <p className="text-muted-foreground text-sm">Your productivity analytics and mood trends.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {statCards.map((s) => (
          <div key={s.label} className="glass rounded-xl p-4 flex flex-col items-center text-center gap-1">
            <s.icon className={`h-5 w-5 ${s.color}`} />
            <span className="text-2xl font-bold">{s.value}</span>
            <span className="text-xs text-muted-foreground">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly productivity */}
        <div className="glass rounded-xl p-5">
          <h3 className="text-sm font-medium mb-4">Weekly Tasks Completed</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyProductivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="week" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Bar dataKey="completed" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Mood trend */}
        <div className="glass rounded-xl p-5">
          <h3 className="text-sm font-medium mb-4">Mood Trend (30 days)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={moodTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" interval={6} />
              <YAxis domain={[0, 5]} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Line
                dataKey="score"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={false}
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Habit completion rates */}
        <div className="glass rounded-xl p-5">
          <h3 className="text-sm font-medium mb-4">Habit Completion (30 days)</h3>
          {habitRates.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No habits yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={habitRates}
                  dataKey="rate"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  label={({ name, rate }) => `${name} ${rate}%`}
                >
                  {habitRates.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  formatter={(value: number) => `${value}%`}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Journal word count */}
        <div className="glass rounded-xl p-5">
          <h3 className="text-sm font-medium mb-4">Words Written (30 days)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={journalStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" interval={6} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <defs>
                <linearGradient id="wordGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                dataKey="words"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                fill="url(#wordGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </AnimatedPage>
  );
};

export default Insights;
