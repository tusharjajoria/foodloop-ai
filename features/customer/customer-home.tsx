import { Gift, MapPin, Sparkles } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { SearchBar } from "@/components/common/search-bar";
import { CategoryChips } from "@/components/domain/category-chips";
import { FoodCard } from "@/components/domain/food-card";
import { RestaurantCard } from "@/components/domain/restaurant-card";
import { foodItems, restaurants } from "@/constants/data";
import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/common/section-title";

export function CustomerHome() {
  return (
    <main className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-3xl bg-foreground p-8 text-background shadow-soft">
            <p className="flex items-center gap-2 text-sm font-semibold text-primary">
              <MapPin className="h-4 w-4" />
              Indiranagar, Bengaluru
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">Good evening, Tushar.</h1>
            <p className="mt-4 max-w-2xl text-background/70">Find premium surplus food nearby before it expires.</p>
            <div className="mt-7 max-w-2xl">
              <SearchBar />
            </div>
          </div>
          <Card className="p-6">
            <Gift className="h-8 w-8 text-accent" />
            <h2 className="mt-5 text-2xl font-bold">Tonight's loop deal</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Extra 15% off sealed desserts from hotel partners after 8 PM.</p>
          </Card>
        </section>
        <CategoryChips />
        <section>
          <SectionTitle title="Featured food" description="Realistic dummy listings with countdowns, discounts, ratings, and reservation actions." />
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {foodItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        </section>
        <section>
          <SectionTitle title="Nearby restaurants" />
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </section>
        <section className="grid gap-5 md:grid-cols-3">
          {["Up to 70% off", "Pickup in 20 mins", "Sealed partner items"].map((label) => (
            <Card key={label} className="flex items-center gap-4 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Sparkles className="h-5 w-5" />
              </span>
              <p className="font-semibold">{label}</p>
            </Card>
          ))}
        </section>
      </div>
    </main>
  );
}
