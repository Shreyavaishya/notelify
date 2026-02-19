import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";

// --- Types ---
export interface Task {
  id: string;
  title: string;
  priority: "low" | "medium" | "high";
  dueDate: string | null;
  completed: boolean;
  createdAt: string;
  order: number;
}

export interface JournalEntry {
  id: string;
  content: string;
  mood: string;
  tags: string[];
  createdAt: string;
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  completedDates: string[];
  createdAt: string;
}

export interface MoodEntry {
  date: string;
  mood: string;
}

interface AppState {
  tasks: Task[];
  journal: JournalEntry[];
  habits: Habit[];
  moods: MoodEntry[];
}

interface AppContextType extends AppState {
  setTasks: (tasks: Task[]) => void;
  setJournal: (entries: JournalEntry[]) => void;
  setHabits: (habits: Habit[]) => void;
  addMood: (mood: string) => void;
  todayMood: string | null;
}

const STORAGE_KEY = "Notelify-data";

const defaults: AppState = { tasks: [], journal: [], habits: [], moods: [] };

function load(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

function save(state: AppState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load);

  useEffect(() => {
    save(state);
  }, [state]);

  const setTasks = useCallback((tasks: Task[]) => setState((s) => ({ ...s, tasks })), []);
  const setJournal = useCallback((journal: JournalEntry[]) => setState((s) => ({ ...s, journal })), []);
  const setHabits = useCallback((habits: Habit[]) => setState((s) => ({ ...s, habits })), []);

  const today = new Date().toISOString().slice(0, 10);
  const todayMood = state.moods.find((m) => m.date === today)?.mood ?? null;

  const addMood = useCallback(
    (mood: string) =>
      setState((s) => {
        const filtered = s.moods.filter((m) => m.date !== today);
        return { ...s, moods: [...filtered, { date: today, mood }] };
      }),
    [today]
  );

  return (
    <AppContext.Provider value={{ ...state, setTasks, setJournal, setHabits, addMood, todayMood }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppData must be used within AppProvider");
  return ctx;
}
