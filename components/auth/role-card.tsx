"use client";

import type { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type RoleCardProps<TValue extends string> = {
  value: TValue;
  title: string;
  description: string;
  icon: LucideIcon;
  selected: boolean;
  onSelect: (value: TValue) => void;
};

export function RoleCard<TValue extends string>({ value, title, description, icon: Icon, selected, onSelect }: RoleCardProps<TValue>) {
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      className={cn(
        "group relative flex min-h-48 flex-col justify-between rounded-3xl border bg-card p-6 text-left shadow-soft transition-all hover:-translate-y-1 hover:border-primary/70 hover:shadow-glow",
        selected && "border-primary bg-primary/5 ring-2 ring-primary/20"
      )}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </span>
      {selected ? (
        <span className="absolute right-5 top-5 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="h-4 w-4" />
        </span>
      ) : null}
      <span>
        <span className="block text-lg font-bold tracking-tight">{title}</span>
        <span className="mt-2 block text-sm leading-6 text-muted-foreground">{description}</span>
      </span>
    </button>
  );
}
