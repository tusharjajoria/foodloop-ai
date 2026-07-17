import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <div className="w-full max-w-xl rounded-3xl bg-background p-8 text-center shadow-soft">
        <div className="flex justify-center">
          <Logo />
        </div>
        <p className="mt-10 text-sm font-semibold uppercase tracking-[0.22em] text-primary">404</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">This page has left the loop.</h1>
        <p className="mt-4 text-muted-foreground">The route does not exist in this frontend milestone.</p>
        <Button asChild className="mt-8">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Back to landing
          </Link>
        </Button>
      </div>
    </main>
  );
}
