import { useAppData } from "@/context/AppContext";
import { CheckCircle2, Circle } from "lucide-react";

export function TasksPreview() {
  const { tasks, setTasks } = useAppData();
  const today = new Date().toISOString().slice(0, 10);

  const todayTasks = tasks
    .filter((t) => !t.completed && (!t.dueDate || t.dueDate <= today))
    .sort((a, b) => a.order - b.order)
    .slice(0, 5);

  const toggleTask = (id: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const priorityDot: Record<string, string> = {
    high: "bg-destructive",
    medium: "bg-amber-400",
    low: "bg-sage",
  };

  if (todayTasks.length === 0) {
    return (
      <div className="glass rounded-xl p-5 space-y-3">
        <p className="text-sm font-medium text-muted-foreground">Today's Tasks</p>
        <p className="text-sm text-muted-foreground/60 text-center py-4">
          No tasks for today — enjoy the calm ☁️
        </p>
      </div>
    );
  }

  return (
    <div className="glass rounded-xl p-5 space-y-3">
      <p className="text-sm font-medium text-muted-foreground">Today's Tasks</p>
      <ul className="space-y-2">
        {todayTasks.map((task) => (
          <li key={task.id} className="flex items-center gap-3 group">
            <button
              onClick={() => toggleTask(task.id)}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {task.completed ? (
                <CheckCircle2 className="h-5 w-5 text-primary" />
              ) : (
                <Circle className="h-5 w-5" />
              )}
            </button>
            <span className="flex-1 text-sm">{task.title}</span>
            <span className={`h-2 w-2 rounded-full ${priorityDot[task.priority]}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
