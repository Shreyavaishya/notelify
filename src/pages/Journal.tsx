import { useState, useMemo, useCallback } from "react";
import { useAppData, JournalEntry } from "@/context/AppContext";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { JournalEditor } from "@/components/journal/JournalEditor";
import { JournalTimeline } from "@/components/journal/JournalTimeline";
import { FocusMode } from "@/components/journal/FocusMode";
import { AnimatedPage } from "@/components/AnimatedPage";

const Journal = () => {
  const { journal, setJournal } = useAppData();
  const [search, setSearch] = useState("");
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);
  const [focusMode, setFocusMode] = useState(false);
  const [draftContent, setDraftContent] = useState("");

  const sorted = useMemo(
    () => [...journal].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [journal]
  );

  const handleSave = useCallback(
    (content: string, mood: string, tags: string[]) => {
      if (editingEntry) {
        setJournal(journal.map((e) => (e.id === editingEntry.id ? { ...e, content, mood, tags } : e)));
        setEditingEntry(null);
      } else {
        const newEntry: JournalEntry = {
          id: crypto.randomUUID(),
          content,
          mood,
          tags,
          createdAt: new Date().toISOString(),
        };
        setJournal([...journal, newEntry]);
      }
    },
    [editingEntry, journal, setJournal]
  );

  const handleDelete = useCallback(
    (id: string) => setJournal(journal.filter((e) => e.id !== id)),
    [journal, setJournal]
  );

  const handleEdit = (entry: JournalEntry) => setEditingEntry(entry);
  const cancelEdit = () => setEditingEntry(null);

  const openFocusMode = () => {
    setDraftContent("");
    setFocusMode(true);
  };

  const closeFocusMode = (content: string) => {
    setFocusMode(false);
    if (content.trim()) {
      setDraftContent(content);
      // Save immediately as a new entry
      const newEntry: JournalEntry = {
        id: crypto.randomUUID(),
        content: content.trim(),
        mood: "",
        tags: [],
        createdAt: new Date().toISOString(),
      };
      setJournal([...journal, newEntry]);
    }
  };

  return (
    <>
      {focusMode && <FocusMode initialContent={draftContent} onClose={closeFocusMode} />}

      <AnimatedPage className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight mb-1">Journal</h1>
          <p className="text-muted-foreground text-sm">Your thoughts, moods, and reflections.</p>
        </div>

        <JournalEditor
          editingEntry={editingEntry}
          onSave={handleSave}
          onCancel={cancelEdit}
          onFocusMode={openFocusMode}
        />

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search entries…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-background/50"
          />
        </div>

        <JournalTimeline entries={sorted} search={search} onEdit={handleEdit} onDelete={handleDelete} />
      </AnimatedPage>
    </>
  );
};

export default Journal;
