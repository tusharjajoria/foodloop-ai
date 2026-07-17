import { Plus } from "lucide-react";
import { AnalyticsCard } from "@/components/domain/analytics-card";
import { DummyChart } from "@/components/domain/dummy-chart";
import { FoodCard } from "@/components/domain/food-card";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { dashboardMetrics, foodItems } from "@/constants/data";

export function RestaurantDashboard() {
  return (
    <main className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <section className="flex flex-col justify-between gap-5 rounded-3xl bg-foreground p-8 text-background shadow-soft md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold text-primary">Restaurant dashboard</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight">Green Bowl Kitchen</h1>
            <p className="mt-2 text-background/70">Monitor recovered revenue, saved food, and live surplus listings.</p>
          </div>
          <Button size="lg" variant="accent">
            <Plus className="h-4 w-4" />
            Upload Food
          </Button>
        </section>
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardMetrics.map((metric) => (
            <AnalyticsCard key={metric.label} metric={metric} />
          ))}
        </section>
        <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <DummyChart />
          <Card className="p-6">
            <h2 className="text-xl font-bold">Operational notes</h2>
            <div className="mt-5 space-y-4">
              {["Paneer listings expire in under 2 hours", "Dessert boxes converting 22% faster", "Upload before dinner rush for best recovery"].map((item) => (
                <div key={item} className="rounded-2xl bg-muted p-4 text-sm text-muted-foreground">
                  {item}
                </div>
              ))}
            </div>
          </Card>
        </section>
        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Recent listings</h2>
            <Button variant="secondary">View all</Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {foodItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
