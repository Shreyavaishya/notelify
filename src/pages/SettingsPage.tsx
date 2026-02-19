import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { useEffect, useState, useRef } from "react";
import { useAppData } from "@/context/AppContext";
import { Download, Upload, Trash2, Sun, Moon } from "lucide-react";
import { AnimatedPage } from "@/components/AnimatedPage";
import { toast } from "sonner";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const STORAGE_KEY = "Notelify-data";

const SettingsPage = () => {
  const { tasks, journal, habits, moods, setTasks, setJournal, setHabits } = useAppData();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("Notelify-theme", dark ? "dark" : "light");
  }, [dark]);

  const handleExport = () => {
    const data = JSON.stringify({ tasks, journal, habits, moods }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Notelify-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Data exported successfully");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target?.result as string);
        if (parsed.tasks) setTasks(parsed.tasks);
        if (parsed.journal) setJournal(parsed.journal);
        if (parsed.habits) setHabits(parsed.habits);
        if (parsed.moods) {
          const raw = localStorage.getItem(STORAGE_KEY);
          const current = raw ? JSON.parse(raw) : {};
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, moods: parsed.moods }));
        }
        toast.success("Data imported successfully — reload to see mood data");
      } catch {
        toast.error("Invalid JSON file");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setTasks([]);
    setJournal([]);
    setHabits([]);
    toast.success("All data has been reset");
  };

  return (
    <AnimatedPage className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight mb-1">Settings</h1>
        <p className="text-muted-foreground text-sm">Customize your Notelify experience.</p>
      </div>

      <div className="glass rounded-xl divide-y divide-border">
        {/* Theme */}
        <div className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            {dark ? <Moon className="h-4 w-4 text-muted-foreground" /> : <Sun className="h-4 w-4 text-amber-500" />}
            <div>
              <p className="font-medium text-sm">Dark Mode</p>
              <p className="text-xs text-muted-foreground">Toggle between light and dark theme</p>
            </div>
          </div>
          <Switch checked={dark} onCheckedChange={setDark} />
        </div>

        {/* Export */}
        <div className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            <Download className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="font-medium text-sm">Export Data</p>
              <p className="text-xs text-muted-foreground">Download all your data as a JSON file</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleExport}>
            Export
          </Button>
        </div>

        {/* Import */}
        <div className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            <Upload className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="font-medium text-sm">Import Data</p>
              <p className="text-xs text-muted-foreground">Restore from a previously exported JSON file</p>
            </div>
          </div>
          <input ref={fileInputRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
          <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
            Import
          </Button>
        </div>

        {/* Reset */}
        <div className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            <Trash2 className="h-4 w-4 text-destructive" />
            <div>
              <p className="font-medium text-sm">Reset All Data</p>
              <p className="text-xs text-muted-foreground">Permanently delete all tasks, entries, and habits</p>
            </div>
          </div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="sm">Reset</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete all your tasks, journal entries, habits, and mood data. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleReset}>Delete everything</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </AnimatedPage>
  );
};

export default SettingsPage;
