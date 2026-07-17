"use client";

import Link from "next/link";
import { Menu, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { authNav, mainNav } from "@/constants/navigation";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/82 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-muted-foreground transition hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="icon" aria-label="Theme preview">
            <Sun className="h-4 w-4 dark:hidden" />
            <Moon className="hidden h-4 w-4 dark:block" />
          </Button>
          {authNav.map((item, index) => (
            <Button key={item.href} asChild variant={index === 0 ? "ghost" : "default"}>
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </div>
        <Button variant="secondary" size="icon" className="md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </Button>
      </div>
      {open ? (
        <div className="border-t bg-background px-4 py-4 md:hidden">
          <div className="grid gap-2">
            {[...mainNav, ...authNav].map((item) => (
              <Link key={item.href} href={item.href} className="rounded-2xl px-4 py-3 text-sm font-medium hover:bg-muted" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
