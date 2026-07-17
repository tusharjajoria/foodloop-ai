"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import type { UserRole } from "@/types/auth";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/hooks/auth/use-auth";
import { getDefaultDashboardRoute } from "@/lib/auth/routes";

type ProtectedRouteProps = {
  allowedRoles: UserRole[];
  children: ReactNode;
};

export function ProtectedRoute({ allowedRoles, children }: ProtectedRouteProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { ready, user } = useAuth();

  useEffect(() => {
    if (!ready) {
      return;
    }

    if (!user) {
      router.replace(`/auth/login?next=${encodeURIComponent(pathname)}`);
      return;
    }

    if (!allowedRoles.includes(user.role)) {
      router.replace(getDefaultDashboardRoute(user));
    }
  }, [allowedRoles, pathname, ready, router, user]);

  if (!ready || !user || !allowedRoles.includes(user.role)) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
        <Card className="p-7 text-center">
          <p className="text-sm font-semibold text-primary">Checking access</p>
          <p className="mt-2 text-sm text-muted-foreground">Routing you to the right dashboard.</p>
        </Card>
      </main>
    );
  }

  return <>{children}</>;
}
