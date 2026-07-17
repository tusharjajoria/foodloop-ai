import Image from "next/image";
import { notFound } from "next/navigation";
import { Clock3, MapPin, ShieldCheck, Star } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ReserveDialog } from "@/components/common/modal-demo";
import { foodItems } from "@/constants/data";
import { formatCurrency } from "@/lib/utils";

export function FoodDetails({ id }: { id: string }) {
  const item = foodItems.find((food) => food.id === id);

  if (!item) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8">
        <Card className="overflow-hidden">
          <div className="relative aspect-[16/10]">
            <Image src={item.image} alt={item.name} fill className="object-cover" priority />
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight">{item.name}</h1>
            <p className="mt-4 leading-7 text-muted-foreground">{item.description}</p>
          </div>
        </Card>
        <aside className="space-y-5">
          <Card className="p-6">
            <p className="text-sm text-muted-foreground line-through">{formatCurrency(item.originalPrice)}</p>
            <p className="text-4xl font-bold">{formatCurrency(item.discountedPrice)}</p>
            <div className="mt-5 grid gap-3 text-sm">
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {item.distance} away</span>
              <span className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-accent" /> {item.expiresInMinutes} minutes freshness window</span>
              <span className="flex items-center gap-2"><Star className="h-4 w-4 text-accent" /> {item.rating} restaurant rating</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Safety checked dummy status</span>
            </div>
            <div className="mt-6 grid gap-3">
              <ReserveDialog />
              <Button variant="secondary" size="lg">Save for later</Button>
            </div>
          </Card>
        </aside>
      </div>
    </main>
  );
}
