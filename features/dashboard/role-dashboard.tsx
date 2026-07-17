"use client";

import { Bike, ClipboardList, LogOut, PackageCheck, Plus, ShieldCheck, ShoppingBag, Store } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { useAuth } from "@/hooks/auth/use-auth";
import type { UserRole } from "@/types/auth";
import { getBusinessModules, getBusinessTypeLabel } from "@/lib/auth/role-utils";

type RoleDashboardProps = {
  role: UserRole;
};

export function RoleDashboard({ role }: RoleDashboardProps) {
  return (
    <ProtectedRoute allowedRoles={[role]}>
      <DashboardContent role={role} />
    </ProtectedRoute>
  );
}

function DashboardContent({ role }: RoleDashboardProps) {
  const { user, logout } = useAuth();
  const title = getTitle(role, user?.businessType);
  const modules = getModules(role, user);

  return (
    <main className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <section className="flex flex-col justify-between gap-5 rounded-3xl bg-foreground p-8 text-background shadow-soft md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold text-primary">Protected dashboard</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight">{title}</h1>
            <p className="mt-2 max-w-2xl text-background/70">{getDescription(role, user?.businessType)}</p>
          </div>
          <Button size="lg" variant={role === "business_partner" ? "accent" : "secondary"} onClick={logout}>
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          {modules.map((module) => (
            <Card key={module.title} className="p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <module.icon className="h-5 w-5" />
              </span>
              <h2 className="mt-6 text-xl font-bold tracking-tight">{module.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{module.description}</p>
            </Card>
          ))}
        </section>
      </div>
    </main>
  );
}

function getTitle(role: UserRole, businessType?: NonNullable<ReturnType<typeof useAuth>["user"]>["businessType"]) {
  if (role === "business_partner") {
    return `${getBusinessTypeLabel(businessType)} dashboard`;
  }

  if (role === "delivery_partner") {
    return "Delivery dashboard";
  }

  if (role === "admin") {
    return "Admin dashboard";
  }

  return "Customer dashboard";
}

function getDescription(role: UserRole, businessType?: NonNullable<ReturnType<typeof useAuth>["user"]>["businessType"]) {
  if (role === "business_partner" && businessType === "grocery_store") {
    return "Grocery stores use the reusable business dashboard with modules for eligible sealed, dry, bakery, and longer shelf-life surplus.";
  }

  if (role === "business_partner") {
    return "Restaurants, hotels, caterers, and bakeries share the same business dashboard for surplus uploads and orders.";
  }

  if (role === "delivery_partner") {
    return "Delivery partners are routed here after mock authentication.";
  }

  if (role === "admin") {
    return "Admin access is modeled in routing without adding a separate login or signup flow.";
  }

  return "Customers land here to browse discounted surplus food from food businesses.";
}

function getModules(role: UserRole, user: ReturnType<typeof useAuth>["user"]) {
  if (role === "business_partner") {
    return getBusinessModules(user).map((title) => ({
      title,
      description: user?.businessType === "grocery_store" ? "Available for grocery partners in Version 1." : "Available for food business partners in Version 1.",
      icon: title.includes("Upload") ? Plus : title.includes("order") || title.includes("orders") ? ClipboardList : PackageCheck
    }));
  }

  if (role === "delivery_partner") {
    return [
      { title: "Available pickups", description: "Frontend-only shell for pickup routing.", icon: Bike },
      { title: "Active deliveries", description: "Mock protected module for delivery partners.", icon: ClipboardList },
      { title: "Completed runs", description: "Ready for later backend data.", icon: PackageCheck }
    ];
  }

  if (role === "admin") {
    return [
      { title: "User access", description: "Role-routing shell for marketplace admins.", icon: ShieldCheck },
      { title: "Business review", description: "Mock module for future approvals.", icon: Store },
      { title: "Marketplace health", description: "No analytics backend in Sprint 2.", icon: ClipboardList }
    ];
  }

  return [
    { title: "Surplus marketplace", description: "Browse discounted surplus food listings.", icon: ShoppingBag },
    { title: "Orders", description: "Mock protected customer module.", icon: ClipboardList },
    { title: "Saved businesses", description: "Ready for future customer preferences.", icon: Store }
  ];
}
