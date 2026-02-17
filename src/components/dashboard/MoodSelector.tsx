import { cn } from "@/lib/utils";

const MOODS = [
  { emoji: "😊", label: "Happy" },
  { emoji: "😌", label: "Calm" },
  { emoji: "😐", label: "Neutral" },
  { emoji: "😔", label: "Sad" },
  { emoji: "😤", label: "Stressed" },
  { emoji: "😴", label: "Tired" },
];

interface MoodSelectorProps {
  selected: string | null;
  onSelect: (mood: string) => void;
}

export function MoodSelector({ selected, onSelect }: MoodSelectorProps) {
  return (
    <div className="glass rounded-xl p-5 space-y-3">
      <p className="text-sm font-medium text-muted-foreground">How are you feeling?</p>
      <div className="flex gap-2 flex-wrap">
        {MOODS.map((m) => (
          <button
            key={m.emoji}
            onClick={() => onSelect(m.emoji)}
            className={cn(
              "flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200",
              "hover:bg-muted/60 hover:scale-105",
              selected === m.emoji
                ? "bg-primary/10 ring-2 ring-primary/30 scale-105"
                : "bg-transparent"
            )}
          >
            <span className="text-2xl">{m.emoji}</span>
            <span className="text-[10px] text-muted-foreground">{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
