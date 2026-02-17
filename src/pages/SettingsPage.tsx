import { Switch } from "@/components/ui/switch";
import { useEffect, useState } from "react";

const SettingsPage = () => {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("mindflow-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight mb-2">Settings</h1>
        <p className="text-muted-foreground">Customize your MindFlow experience.</p>
      </div>

      <div className="glass rounded-xl divide-y divide-border">
        <div className="flex items-center justify-between p-5">
          <div>
            <p className="font-medium">Dark Mode</p>
            <p className="text-sm text-muted-foreground">Toggle between light and dark theme</p>
          </div>
          <Switch checked={dark} onCheckedChange={setDark} />
        </div>
        <div className="p-5 text-muted-foreground text-sm">
          More settings coming soon — accent colors, sounds, data reset.
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
