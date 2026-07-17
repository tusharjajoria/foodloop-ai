import type { AnalyticsMetric } from "@/types";
import { Card } from "@/components/ui/card";

export function AnalyticsCard({ metric }: { metric: AnalyticsMetric }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">{metric.label}</p>
          <p className="text-2xl font-bold tracking-tight">{metric.value}</p>
          <p className="text-xs font-medium text-primary">{metric.delta}</p>
        </div>
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <metric.icon className="h-5 w-5" />
        </span>
      </div>
    </Card>
  );
}
