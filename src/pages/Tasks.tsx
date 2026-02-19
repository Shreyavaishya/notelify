import { useState, useMemo, useCallback } from "react";
import { useAppData, Task } from "@/context/AppContext";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { TaskItem } from "@/components/tasks/TaskItem";
import { TaskDialog } from "@/components/tasks/TaskDialog";
import { AnimatedPage } from "@/components/AnimatedPage";
import { EmptyState } from "@/components/EmptyState";

const Tasks = () => {
  const { tasks, setTasks } = useAppData();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);

  const today = new Date().toISOString().slice(0, 10);

  const sorted = useMemo(() => [...tasks].sort((a, b) => a.order - b.order), [tasks]);

  const todayTasks = useMemo(
    () => sorted.filter((t) => !t.completed && (!t.dueDate || t.dueDate <= today)),
    [sorted, today]
  );
  const upcomingTasks = useMemo(
    () => sorted.filter((t) => !t.completed && t.dueDate && t.dueDate > today),
    [sorted, today]
  );
  const completedTasks = useMemo(() => sorted.filter((t) => t.completed), [sorted]);

  const handleSave = useCallback(
    (title: string, priority: Task["priority"], dueDate: string | null) => {
      if (editingTask) {
        setTasks(tasks.map((t) => (t.id === editingTask.id ? { ...t, title, priority, dueDate } : t)));
      } else {
        const newTask: Task = {
          id: crypto.randomUUID(),
          title,
          priority,
          dueDate,
          completed: false,
          createdAt: new Date().toISOString(),
          order: tasks.length,
        };
        setTasks([...tasks, newTask]);
      }
      setEditingTask(null);
    },
    [editingTask, tasks, setTasks]
  );

  const toggleTask = useCallback(
    (id: string) => setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))),
    [tasks, setTasks]
  );

  const deleteTask = useCallback(
    (id: string) => setTasks(tasks.filter((t) => t.id !== id)),
    [tasks, setTasks]
  );

  const openEdit = (task: Task) => {
    setEditingTask(task);
    setDialogOpen(true);
  };

  const openNew = () => {
    setEditingTask(null);
    setDialogOpen(true);
  };

  // Drag and drop
  const onDragStart = (_e: React.DragEvent, id: string) => setDragId(id);

  const onDragOver = (e: React.DragEvent) => e.preventDefault();

  const onDrop = useCallback(
    (_e: React.DragEvent, targetId: string) => {
      if (!dragId || dragId === targetId) return;
      const items = [...tasks];
      const fromIdx = items.findIndex((t) => t.id === dragId);
      const toIdx = items.findIndex((t) => t.id === targetId);
      const [moved] = items.splice(fromIdx, 1);
      items.splice(toIdx, 0, moved);
      setTasks(items.map((t, i) => ({ ...t, order: i })));
      setDragId(null);
    },
    [dragId, tasks, setTasks]
  );

  const renderList = (list: Task[]) =>
    list.length === 0 ? (
      <EmptyState
        icon="tasks"
        title="No tasks here"
        description="Add a task to get started with your productivity journey."
      />
    ) : (
      <ul className="space-y-2">
        {list.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onEdit={openEdit}
            onDelete={deleteTask}
            onDragStart={onDragStart}
            onDragOver={onDragOver}
            onDrop={onDrop}
          />
        ))}
      </ul>
    );

  return (
    <AnimatedPage className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight mb-1">Tasks</h1>
          <p className="text-muted-foreground text-sm">Manage your daily to-dos.</p>
        </div>
        <Button onClick={openNew} className="gap-2">
          <Plus className="h-4 w-4" /> New Task
        </Button>
      </div>

      <Tabs defaultValue="today" className="space-y-4">
        <TabsList>
          <TabsTrigger value="today">Today ({todayTasks.length})</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming ({upcomingTasks.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedTasks.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="today">{renderList(todayTasks)}</TabsContent>
        <TabsContent value="upcoming">{renderList(upcomingTasks)}</TabsContent>
        <TabsContent value="completed">{renderList(completedTasks)}</TabsContent>
      </Tabs>

      <TaskDialog open={dialogOpen} onOpenChange={setDialogOpen} task={editingTask} onSave={handleSave} />
    </AnimatedPage>
  );
};

export default Tasks;
