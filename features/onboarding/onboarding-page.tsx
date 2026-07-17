"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BellRing, Leaf, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Logo } from "@/components/brand/logo";

const pages = [
  { title: "Discover surplus near you", text: "Premium restaurants and bakeries list safe food at lower prices.", icon: ShoppingBag },
  { title: "Reserve before it expires", text: "Countdown-led cards make freshness and pickup windows easy to understand.", icon: BellRing },
  { title: "Track real impact", text: "Every meal saved reduces waste, emissions, and lost business revenue.", icon: Leaf }
];

export function OnboardingPage() {
  return (
    <main className="min-h-screen bg-muted/40 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <Logo />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pages.map((page, index) => (
            <motion.div key={page.title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.12 }}>
              <Card className="h-full p-7">
                <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                  <page.icon className="h-7 w-7" />
                </span>
                <h2 className="mt-8 text-2xl font-bold">{page.title}</h2>
                <p className="mt-3 leading-7 text-muted-foreground">{page.text}</p>
              </Card>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 flex items-center justify-between rounded-3xl bg-background p-5 shadow-soft">
          <div className="flex gap-2">
            {pages.map((page, index) => (
              <span key={page.title} className={index === 0 ? "h-2 w-8 rounded-full bg-primary" : "h-2 w-2 rounded-full bg-border"} />
            ))}
          </div>
          <Button asChild>
            <Link href="/login">
              Continue <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
