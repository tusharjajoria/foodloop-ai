import { Award, Leaf, Settings } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const profileStats = [
  { value: "28", label: "meals reserved", icon: Award },
  { value: "42 kg", label: "food saved", icon: Leaf },
  { value: "₹3,420", label: "estimated savings", icon: Award }
];

export function ProfilePage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Card className="p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary text-3xl font-bold text-primary-foreground">T</div>
              <div>
                <h1 className="text-3xl font-bold">Tushar Sharma</h1>
                <p className="text-muted-foreground">FoodLoop early member</p>
              </div>
            </div>
            <Button variant="secondary"><Settings className="h-4 w-4" /> Edit profile</Button>
          </div>
        </Card>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {profileStats.map((stat) => (
            <Card key={stat.label} className="p-6">
              <stat.icon className="h-6 w-6 text-primary" />
              <p className="mt-5 text-3xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
