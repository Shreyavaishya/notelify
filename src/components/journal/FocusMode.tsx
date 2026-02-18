import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Minimize2 } from "lucide-react";

interface FocusModeProps {
  initialContent: string;
  onClose: (content: string) => void;
}

export function FocusMode({ initialContent, onClose }: FocusModeProps) {
  const [content, setContent] = useState(initialContent);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in"
      style={{
        background: "linear-gradient(135deg, hsl(var(--lavender) / 0.15), hsl(var(--pastel-blue) / 0.15), hsl(var(--sage) / 0.1))",
        backdropFilter: "blur(40px)",
      }}
    >
      {/* Subtle floating orb */}
      <div
        className="absolute top-1/4 left-1/3 w-64 h-64 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(var(--primary) / 0.4), transparent)",
          animation: "pulse 6s ease-in-out infinite",
        }}
      />

      <div className="relative w-full max-w-2xl mx-auto px-6">
        <div className="flex justify-between items-center mb-6">
          <p className="text-sm text-muted-foreground font-medium tracking-wide uppercase">Focus Mode</p>
          <Button variant="ghost" size="sm" className="gap-1.5" onClick={() => onClose(content)}>
            <Minimize2 className="h-4 w-4" /> Exit
          </Button>
        </div>

        <Textarea
          autoFocus
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Let your thoughts flow…"
          className="min-h-[60vh] resize-none bg-background/30 border-border/30 text-base leading-relaxed backdrop-blur-sm focus-visible:ring-primary/30"
        />

        <p className="text-xs text-muted-foreground/50 mt-4 text-center">
          {content.split(/\s+/).filter(Boolean).length} words
        </p>
      </div>
    </div>
  );
}
