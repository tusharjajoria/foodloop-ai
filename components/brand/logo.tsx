import { Leaf } from "lucide-react";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-glow">
        <Leaf className="h-5 w-5" />
      </span>
      <span className="text-lg font-bold tracking-tight">FoodLoop AI</span>
    </Link>
  );
}
