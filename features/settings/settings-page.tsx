import { Bell, Moon, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Card } from "@/components/ui/card";

const settings = [
  { label: "Fresh deal notifications", text: "Get alerts when nearby premium food is listed.", icon: Bell },
  { label: "Dark mode ready", text: "Theme tokens support light and dark UI surfaces.", icon: Moon },
  { label: "Trust and safety", text: "Preview controls for future food quality preferences.", icon: ShieldCheck }
];

export function SettingsPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight">Settings</h1>
        <div className="mt-8 grid gap-4">
          {settings.map((item) => (
            <Card key={item.label} className="flex items-center justify-between gap-5 p-5">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-semibold">{item.label}</h2>
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </div>
              </div>
              <span className="h-7 w-12 rounded-full bg-primary p-1">
                <span className="block h-5 w-5 rounded-full bg-white" />
              </span>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
