const Dashboard = () => {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">{greeting} ✨</h1>
        <p className="text-muted-foreground mt-1">{today}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Tasks Done", value: "0", emoji: "✅" },
          { label: "Habit Streak", value: "0 days", emoji: "🔥" },
          { label: "Journal Entries", value: "0", emoji: "📝" },
        ].map((stat) => (
          <div key={stat.label} className="glass rounded-xl p-5 space-y-2">
            <span className="text-2xl">{stat.emoji}</span>
            <p className="text-2xl font-semibold">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
      <div className="glass rounded-xl p-6">
        <p className="text-muted-foreground italic text-center">
          "The secret of getting ahead is getting started."
        </p>
        <p className="text-xs text-muted-foreground/60 text-center mt-2">— Mark Twain</p>
      </div>
    </div>
  );
};

export default Dashboard;
