interface EmptyStateProps {
  icon: "tasks" | "habits" | "journal" | "calendar" | "insights";
  title: string;
  description: string;
  action?: React.ReactNode;
}

const illustrations: Record<EmptyStateProps["icon"], JSX.Element> = {
  tasks: (
    <svg viewBox="0 0 120 120" className="w-24 h-24 mx-auto mb-4" fill="none">
      <circle cx="60" cy="60" r="50" className="fill-muted/50" />
      <rect x="38" y="40" width="44" height="6" rx="3" className="fill-primary/30" />
      <rect x="38" y="52" width="36" height="6" rx="3" className="fill-primary/20" />
      <rect x="38" y="64" width="28" height="6" rx="3" className="fill-primary/15" />
      <circle cx="30" cy="43" r="3" className="fill-primary/40" />
      <circle cx="30" cy="55" r="3" className="fill-primary/30" />
      <circle cx="30" cy="67" r="3" className="fill-primary/20" />
      <path d="M26 43l3 3 6-6" className="stroke-primary/60" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  habits: (
    <svg viewBox="0 0 120 120" className="w-24 h-24 mx-auto mb-4" fill="none">
      <circle cx="60" cy="60" r="50" className="fill-muted/50" />
      <circle cx="60" cy="55" r="22" className="stroke-primary/30" strokeWidth="4" fill="none" />
      <path d="M60 33 A22 22 0 0 1 82 55" className="stroke-primary/60" strokeWidth="4" strokeLinecap="round" fill="none" />
      <text x="60" y="60" textAnchor="middle" dominantBaseline="middle" className="fill-primary/50" fontSize="16">🌱</text>
      <path d="M50 80h20M55 86h10" className="stroke-primary/20" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  journal: (
    <svg viewBox="0 0 120 120" className="w-24 h-24 mx-auto mb-4" fill="none">
      <circle cx="60" cy="60" r="50" className="fill-muted/50" />
      <rect x="35" y="30" width="50" height="60" rx="4" className="fill-card stroke-primary/20" strokeWidth="1.5" />
      <rect x="42" y="40" width="30" height="4" rx="2" className="fill-primary/25" />
      <rect x="42" y="50" width="36" height="4" rx="2" className="fill-primary/18" />
      <rect x="42" y="60" width="24" height="4" rx="2" className="fill-primary/12" />
      <circle cx="75" cy="78" r="8" className="fill-primary/15" />
      <text x="75" y="80" textAnchor="middle" dominantBaseline="middle" fontSize="10">✍️</text>
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 120 120" className="w-24 h-24 mx-auto mb-4" fill="none">
      <circle cx="60" cy="60" r="50" className="fill-muted/50" />
      <rect x="30" y="35" width="60" height="52" rx="5" className="fill-card stroke-primary/20" strokeWidth="1.5" />
      <rect x="30" y="35" width="60" height="14" rx="5" className="fill-primary/15" />
      <line x1="42" y1="30" x2="42" y2="40" className="stroke-primary/30" strokeWidth="2" strokeLinecap="round" />
      <line x1="78" y1="30" x2="78" y2="40" className="stroke-primary/30" strokeWidth="2" strokeLinecap="round" />
      {[0,1,2,3,4].map((r) => [0,1,2,3,4].map((c) => (
        <rect key={`${r}${c}`} x={36 + c * 10} y={54 + r * 6} width="6" height="4" rx="1" className="fill-primary/10" />
      )))}
    </svg>
  ),
  insights: (
    <svg viewBox="0 0 120 120" className="w-24 h-24 mx-auto mb-4" fill="none">
      <circle cx="60" cy="60" r="50" className="fill-muted/50" />
      <rect x="35" y="70" width="10" height="15" rx="2" className="fill-primary/25" />
      <rect x="50" y="55" width="10" height="30" rx="2" className="fill-primary/35" />
      <rect x="65" y="45" width="10" height="40" rx="2" className="fill-primary/45" />
      <rect x="80" y="60" width="10" height="25" rx="2" className="fill-primary/30" />
      <path d="M35 68 Q50 50 65 43 T95 38" className="stroke-primary/40" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  ),
};

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="glass rounded-xl py-12 px-8 text-center animate-fade-in">
      {illustrations[icon]}
      <h3 className="font-medium text-sm mb-1">{title}</h3>
      <p className="text-xs text-muted-foreground mb-4 max-w-[240px] mx-auto">{description}</p>
      {action}
    </div>
  );
}
