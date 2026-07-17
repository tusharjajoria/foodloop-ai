"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Brain, Leaf, Route, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/common/section-title";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const features = [
  { title: "Surplus marketplace", icon: Sparkles, text: "Restaurants list safe surplus food and customers reserve before it expires." },
  { title: "AI-ready safety layer", icon: ShieldCheck, text: "Designed for food classification, expiry prediction, and quality confidence." },
  { title: "Circular routing", icon: Route, text: "Future flows connect NGOs, gaushalas, compost plants, recyclers, and logistics partners." },
  { title: "Sustainability proof", icon: Leaf, text: "Dashboards show meals saved, carbon avoided, and revenue recovered." }
];

export function LandingPage() {
  return (
    <main>
      <Navbar />
      <section className="premium-grid overflow-hidden">
        <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-2 text-sm font-semibold shadow-soft backdrop-blur">
              <BadgeCheck className="h-4 w-4 text-primary" />
              India's premium circular food platform
            </div>
            <div className="space-y-5">
              <h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                Save food. Recover revenue. Build a cleaner India.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                FoodLoop AI helps food businesses turn surplus into affordable meals, donations, and future circular waste streams with a premium customer experience.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/customer">
                  Explore food <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/restaurant">View dashboard</Link>
              </Button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
            <Card className="relative overflow-hidden p-5">
              <div className="rounded-[1.4rem] bg-gradient-to-br from-primary/15 via-background to-accent/15 p-5">
                <div className="grid gap-4">
                  {["Paneer thali", "Dessert cups", "Croissant box"].map((item, index) => (
                    <div key={item} className="flex items-center justify-between rounded-2xl bg-background/86 p-4 shadow-soft backdrop-blur">
                      <div>
                        <p className="font-semibold">{item}</p>
                        <p className="text-sm text-muted-foreground">{index + 1}.2 km away · expires soon</p>
                      </div>
                      <span className="rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-foreground">-65%</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-3xl bg-foreground p-6 text-background">
                  <Brain className="mb-5 h-8 w-8 text-primary" />
                  <p className="text-3xl font-bold">912 kg</p>
                  <p className="mt-1 text-sm text-background/70">CO2e avoided this week</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Platform" title="A premium operating layer for surplus food" description="Start with discovery and reservations. Expand into AI, NGO routing, recycling, and logistics when the marketplace proves demand." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="p-6">
              <feature.icon className="h-8 w-8 text-primary" />
              <h3 className="mt-5 font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.text}</p>
            </Card>
          ))}
        </div>
      </section>
      <section className="bg-muted/50 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {["Businesses upload verified surplus", "Customers reserve nearby deals", "Dashboards prove impact"].map((step, index) => (
            <div key={step} className="rounded-3xl bg-background p-7 shadow-soft">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground">{index + 1}</span>
              <h3 className="mt-6 text-xl font-semibold">{step}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">A clean dummy flow for this milestone, designed so real data can be added later without redesigning the product.</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-20 sm:grid-cols-3 sm:px-6 lg:px-8">
        {[["₹42L+", "potential monthly recovery"], ["18K+", "meals saved"], ["64%", "average discount"]].map(([value, label]) => (
          <Card key={label} className="p-8 text-center">
            <p className="text-4xl font-bold">{value}</p>
            <p className="mt-2 text-sm text-muted-foreground">{label}</p>
          </Card>
        ))}
      </section>
      <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 lg:px-8">
        <Card className="p-8 text-center sm:p-12">
          <p className="text-xl font-semibold leading-8 sm:text-2xl">
            "FoodLoop AI feels like the sustainability product restaurants actually want to use: beautiful, fast, and built around money recovered."
          </p>
          <p className="mt-4 text-sm font-medium text-muted-foreground">Aarav Mehta · Restaurant operator</p>
          <Button asChild className="mt-8" size="lg">
            <Link href="/onboarding">Start onboarding</Link>
          </Button>
        </Card>
      </section>
      <Footer />
    </main>
  );
}
