import { chartData } from "@/constants/data";
import { Card } from "@/components/ui/card";

export function DummyChart() {
  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="font-semibold">Weekly Waste Recovery</h3>
          <p className="text-sm text-muted-foreground">Dummy operational data</p>
        </div>
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">Live preview</span>
      </div>
      <div className="flex h-64 items-end gap-3">
        {chartData.map((item) => (
          <div key={item.day} className="flex flex-1 flex-col items-center gap-3">
            <div className="w-full rounded-t-2xl bg-gradient-to-t from-primary to-accent" style={{ height: `${item.value}%` }} />
            <span className="text-xs text-muted-foreground">{item.day}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
