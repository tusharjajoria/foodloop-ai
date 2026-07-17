import Image from "next/image";
import { Leaf, MapPin, Star } from "lucide-react";
import type { Restaurant } from "@/types";
import { Card } from "@/components/ui/card";

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-[16/10]">
        <Image src={restaurant.image} alt={restaurant.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-semibold">{restaurant.name}</h3>
            <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            {restaurant.rating}
          </span>
        </div>
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {restaurant.distance}
          </span>
          <span className="flex items-center gap-1">
            <Leaf className="h-3.5 w-3.5 text-primary" />
            {restaurant.savedMeals} meals saved
          </span>
        </div>
      </div>
    </Card>
  );
}
