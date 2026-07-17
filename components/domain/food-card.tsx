"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock3, MapPin, Star } from "lucide-react";
import type { FoodItem } from "@/types";
import { useCountdown } from "@/hooks/use-countdown";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function FoodCard({ item }: { item: FoodItem }) {
  const countdown = useCountdown(item.expiresInMinutes);

  return (
    <Card className="group overflow-hidden">
      <Link href={`/food/${item.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image src={item.image} alt={item.name} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
          <div className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold backdrop-blur">
            {item.category}
          </div>
        </div>
      </Link>
      <div className="space-y-4 p-5">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-semibold tracking-tight">{item.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.restaurant}</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold">
              <Star className="h-3.5 w-3.5 fill-accent text-accent" />
              {item.rating}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {item.distance}
            </span>
            <span className={countdown.urgent ? "flex items-center gap-1 text-accent" : "flex items-center gap-1"}>
              <Clock3 className="h-3.5 w-3.5" />
              {countdown.label}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground line-through">{formatCurrency(item.originalPrice)}</p>
            <p className="text-xl font-bold">{formatCurrency(item.discountedPrice)}</p>
          </div>
          <Button size="sm">Reserve</Button>
        </div>
      </div>
    </Card>
  );
}
