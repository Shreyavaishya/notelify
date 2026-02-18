import { useState } from "react";
import { JournalEntry } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { X, Sparkles, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

const moods = [
  { emoji: "😊", label: "Happy" },
  { emoji: "😌", label: "Calm" },
  { emoji: "😔", label: "Sad" },
  { emoji: "😤", label: "Frustrated" },
  { emoji: "😴", label: "Tired" },
  { emoji: "🤩", label: "Excited" },
  { emoji: "😰", label: "Anxious" },
  { emoji: "🥰", label: "Grateful" },
];

const prompts = [
  "What made you smile today?",
  "What's one thing you're grateful for right now?",
  "Describe a challenge you faced and how you handled it.",
  "What would make tomorrow a great day?",
  "Write about a moment of kindness you experienced.",
  "What's something you learned about yourself recently?",
  "If you could change one thing about today, what would it be?",
  "What are you looking forward to this week?",
];

interface JournalEditorProps {
  editingEntry: JournalEntry | null;
  onSave: (content: string, mood: string, tags: string[]) => void;
  onCancel: () => void;
  onFocusMode: () => void;
}

export function JournalEditor({ editingEntry, onSave, onCancel, onFocusMode }: JournalEditorProps) {
  const [content, setContent] = useState(editingEntry?.content ?? "");
  const [mood, setMood] = useState(editingEntry?.mood ?? "");
  const [tags, setTags] = useState<string[]>(editingEntry?.tags ?? []);
  const [tagInput, setTagInput] = useState("");

  const addTag = () => {
    const t = tagInput.trim().toLowerCase();
    if (t && !tags.includes(t)) {
      setTags([...tags, t]);
    }
    setTagInput("");
  };

  const removeTag = (tag: string) => setTags(tags.filter((t) => t !== tag));

  const insertPrompt = () => {
    const prompt = prompts[Math.floor(Math.random() * prompts.length)];
    setContent((prev) => (prev ? prev + "\n\n" + prompt : prompt));
  };

  const handleSave = () => {
    if (!content.trim()) return;
    onSave(content.trim(), mood, tags);
    setContent("");
    setMood("");
    setTags([]);
  };

  return (
    <div className="glass rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">
          {editingEntry ? "Edit Entry" : "New Entry"}
        </p>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" className="gap-1.5 text-xs" onClick={insertPrompt}>
            <Sparkles className="h-3.5 w-3.5" /> Prompt
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5 text-xs" onClick={onFocusMode}>
            <Maximize2 className="h-3.5 w-3.5" /> Focus
          </Button>
        </div>
      </div>

      <Textarea
        placeholder="What's on your mind today?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="min-h-[160px] resize-none bg-background/50 border-border/50"
      />

      {/* Mood selector */}
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground">How are you feeling?</p>
        <div className="flex flex-wrap gap-2">
          {moods.map((m) => (
            <button
              key={m.label}
              onClick={() => setMood(mood === m.emoji ? "" : m.emoji)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all border",
                mood === m.emoji
                  ? "bg-primary/15 border-primary/40 text-foreground"
                  : "bg-secondary/50 border-border/50 text-muted-foreground hover:bg-secondary"
              )}
            >
              <span>{m.emoji}</span> {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground">Tags</p>
        <div className="flex items-center gap-2 flex-wrap">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="gap-1 text-xs">
              #{tag}
              <button onClick={() => removeTag(tag)}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          <Input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); addTag(); }
            }}
            placeholder="Add tag…"
            className="w-28 h-7 text-xs bg-background/50"
          />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        {editingEntry && (
          <Button variant="outline" size="sm" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button size="sm" onClick={handleSave} disabled={!content.trim()}>
          {editingEntry ? "Update" : "Save Entry"}
        </Button>
      </div>
    </div>
  );
}
