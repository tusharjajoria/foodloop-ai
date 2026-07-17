import Link from "next/link";
import { Mail, Lock, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/brand/logo";

type AuthShellProps = {
  mode: "login" | "signup";
};

export function AuthShell({ mode }: AuthShellProps) {
  const isLogin = mode === "login";

  return (
    <main className="grid min-h-screen bg-muted/40 lg:grid-cols-[1fr_0.9fr]">
      <section className="flex items-center justify-center px-4 py-10">
        <Card className="w-full max-w-md p-7 sm:p-9">
          <Logo />
          <div className="mt-10 space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">{isLogin ? "Welcome back" : "Create your account"}</h1>
            <p className="text-sm text-muted-foreground">
              {isLogin ? "Continue to your FoodLoop AI workspace." : "Start exploring premium surplus food experiences."}
            </p>
          </div>
          <form className="mt-8 grid gap-4">
            {!isLogin ? <Input icon={<UserRound className="h-4 w-4" />} placeholder="Full name" /> : null}
            <Input icon={<Mail className="h-4 w-4" />} placeholder="Email address" type="email" />
            <Input icon={<Lock className="h-4 w-4" />} placeholder="Password" type="password" />
            <Button type="button" size="lg" className="mt-2">
              {isLogin ? "Login" : "Sign Up"}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {isLogin ? "New to FoodLoop AI?" : "Already have an account?"}{" "}
            <Link href={isLogin ? "/signup" : "/login"} className="font-semibold text-primary">
              {isLogin ? "Create account" : "Login"}
            </Link>
          </p>
        </Card>
      </section>
      <section className="hidden items-center justify-center bg-foreground p-10 text-background lg:flex">
        <div className="max-w-lg space-y-6">
          <p className="rounded-full bg-background/10 px-4 py-2 text-sm font-semibold text-primary">Frontend milestone · dummy data only</p>
          <h2 className="text-5xl font-bold tracking-tight">Beautiful enough for users. Structured enough for scale.</h2>
          <p className="text-background/70">Authentication UI only. No backend, no database, no API calls, and no payment gateway in this milestone.</p>
        </div>
      </section>
    </main>
  );
}
