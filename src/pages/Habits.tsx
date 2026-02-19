import { useState, useCallback } from "react";
import { useAppData, Habit } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { HabitCard } from "@/components/habits/HabitCard";
import { HabitDialog } from "@/components/habits/HabitDialog";
import { AnimatedPage } from "@/components/AnimatedPage";
import { EmptyState } from "@/components/EmptyState";

const Habits = () => {
  const { habits, setHabits } = useAppData();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);

  const today = new Date().toISOString().slice(0, 10);

  const handleSave = useCallback(
    (name: string, icon: string) => {
      if (editingHabit) {
        setHabits(habits.map((h) => (h.id === editingHabit.id ? { ...h, name, icon } : h)));
      } else {
        const newHabit: Habit = {
          id: crypto.randomUUID(),
          name,
          icon,
          completedDates: [],
          createdAt: new Date().toISOString(),
        };
        setHabits([...habits, newHabit]);
      }
      setEditingHabit(null);
    },
    [editingHabit, habits, setHabits]
  );

  const toggleToday = useCallback(
    (id: string) => {
      setHabits(
        habits.map((h) => {
          if (h.id !== id) return h;
          const done = h.completedDates.includes(today);
          return {
            ...h,
            completedDates: done
              ? h.completedDates.filter((d) => d !== today)
              : [...h.completedDates, today],
          };
        })
      );
    },
    [habits, setHabits, today]
  );

  const deleteHabit = useCallback(
    (id: string) => setHabits(habits.filter((h) => h.id !== id)),
    [habits, setHabits]
  );

  const openEdit = (habit: Habit) => {
    setEditingHabit(habit);
    setDialogOpen(true);
  };

  const openNew = () => {
    setEditingHabit(null);
    setDialogOpen(true);
  };

  return (
    <AnimatedPage className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight mb-1">Habits</h1>
          <p className="text-muted-foreground text-sm">Track your daily habits and streaks.</p>
        </div>
        <Button onClick={openNew} className="gap-2">
          <Plus className="h-4 w-4" /> New Habit
        </Button>
      </div>

      {habits.length === 0 ? (
        <EmptyState
          icon="habits"
          title="No habits yet"
          description="Create your first habit and start building streaks! 🌱"
          action={
            <Button onClick={openNew} size="sm" className="gap-2">
              <Plus className="h-3.5 w-3.5" /> New Habit
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onToggleToday={toggleToday}
              onEdit={openEdit}
              onDelete={deleteHabit}
            />
          ))}
        </div>
      )}

      <HabitDialog open={dialogOpen} onOpenChange={setDialogOpen} habit={editingHabit} onSave={handleSave} />
    </AnimatedPage>
  );
};

export default Habits;
