import { useAppData } from "@/context/AppContext";
import { MoodSelector } from "@/components/dashboard/MoodSelector";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { TasksPreview } from "@/components/dashboard/TasksPreview";
import { HabitRings } from "@/components/dashboard/HabitRings";
import { QuoteCard } from "@/components/dashboard/QuoteCard";
import { FloatingActionButton } from "@/components/dashboard/FloatingActionButton";
import { AnimatedPage } from "@/components/AnimatedPage";

const Dashboard = () => {
  const { tasks, journal, habits, todayMood, addMood } = useAppData();

  // ... keep existing code (greeting logic)
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const tasksCompleted = tasks.filter((t) => t.completed).length;

  const bestStreak = habits.reduce((max, h) => {
    let streak = 0;
    const sorted = [...h.completedDates].sort().reverse();
    const d = new Date();
    for (let i = 0; i < sorted.length; i++) {
      const expected = new Date(d);
      expected.setDate(expected.getDate() - i);
      if (sorted[i] === expected.toISOString().slice(0, 10)) streak++;
      else break;
    }
    return Math.max(max, streak);
  }, 0);

  return (
    <AnimatedPage className="max-w-2xl mx-auto space-y-5 pb-24">
      <div className="animate-fade-in">
        <h1 className="text-3xl font-semibold tracking-tight">
          {greeting} <span className="inline-block animate-fade-in">✨</span>
        </h1>
        <p className="text-muted-foreground mt-1">{today}</p>
      </div>

      <MoodSelector selected={todayMood} onSelect={addMood} />
      <StatsCards tasksCompleted={tasksCompleted} habitStreak={bestStreak} journalCount={journal.length} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TasksPreview />
        <HabitRings />
      </div>
      <QuoteCard />
      <FloatingActionButton />
    </AnimatedPage>
  );
};

export default Dashboard;
