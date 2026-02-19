import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { CheckCircle2, BookOpen, Flame, BarChart3, Sparkles } from "lucide-react";

const ONBOARDING_KEY = "mindflow-onboarded";

const steps = [
  {
    icon: Sparkles,
    title: "Welcome to MindFlow ✨",
    description: "Your personal productivity companion. Let's take a quick tour of what you can do.",
    color: "text-primary",
  },
  {
    icon: CheckCircle2,
    title: "Task Manager",
    description: "Organize your to-dos with priorities, due dates, and drag-and-drop reordering. Filter by Today, Upcoming, or Completed.",
    color: "text-blue-500",
  },
  {
    icon: BookOpen,
    title: "Daily Journal",
    description: "Capture your thoughts with mood tracking, tags, and a distraction-free Focus Mode. Use AI prompts for writing inspiration.",
    color: "text-amber-500",
  },
  {
    icon: Flame,
    title: "Habit Tracker",
    description: "Build lasting habits with daily check-ins, streak milestones, progress rings, and a calendar heatmap.",
    color: "text-emerald-500",
  },
  {
    icon: BarChart3,
    title: "Insights & Calendar",
    description: "See your productivity trends, mood patterns, and habit completion rates — all in one unified timeline.",
    color: "text-purple-500",
  },
];

export function WelcomeOnboarding() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!localStorage.getItem(ONBOARDING_KEY)) {
      const timer = setTimeout(() => setOpen(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  const finish = () => {
    localStorage.setItem(ONBOARDING_KEY, "true");
    setOpen(false);
  };

  const current = steps[step];
  const isLast = step === steps.length - 1;

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) finish(); }}>
      <DialogContent className="max-w-sm text-center gap-2">
        <DialogHeader className="items-center">
          <div className={`mx-auto mb-2 p-3 rounded-2xl bg-muted/60 ${current.color}`}>
            <current.icon className="h-8 w-8" />
          </div>
          <DialogTitle className="text-lg">{current.title}</DialogTitle>
          <DialogDescription className="text-sm leading-relaxed">
            {current.description}
          </DialogDescription>
        </DialogHeader>

        {/* Progress dots */}
        <div className="flex justify-center gap-1.5 my-3">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === step ? "w-6 bg-primary" : "w-1.5 bg-muted-foreground/25"
              }`}
            />
          ))}
        </div>

        <div className="flex gap-2 justify-center">
          {step > 0 && (
            <Button variant="ghost" size="sm" onClick={() => setStep(step - 1)}>
              Back
            </Button>
          )}
          {isLast ? (
            <Button size="sm" onClick={finish}>
              Get Started
            </Button>
          ) : (
            <Button size="sm" onClick={() => setStep(step + 1)}>
              Next
            </Button>
          )}
        </div>

        {!isLast && (
          <button onClick={finish} className="text-xs text-muted-foreground hover:text-foreground transition-colors mt-1">
            Skip tour
          </button>
        )}
      </DialogContent>
    </Dialog>
  );
}
