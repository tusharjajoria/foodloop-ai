"use client";

import { useState } from "react";
import { categories } from "@/constants/data";
import { cn } from "@/lib/utils";

export function CategoryChips() {
  const [active, setActive] = useState<string>("Meals");

  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActive(category)}
          className={cn(
            "whitespace-nowrap rounded-full border px-5 py-3 text-sm font-semibold transition",
            active === category ? "border-primary bg-primary text-primary-foreground shadow-glow" : "bg-card text-muted-foreground hover:bg-muted"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
