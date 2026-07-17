import type { AuthUser, UserRole } from "@/types/auth";
import { roleDefinitions } from "@/lib/auth/roles";

export type ProtectedRoute = {
  path: string;
  allowedRoles: UserRole[];
};

export const protectedRoutes: ProtectedRoute[] = [
  { path: "/dashboard/customer", allowedRoles: ["customer"] },
  { path: "/dashboard/business", allowedRoles: ["business_partner"] },
  { path: "/dashboard/delivery", allowedRoles: ["delivery_partner"] },
  { path: "/dashboard/admin", allowedRoles: ["admin"] }
];

export function getDefaultDashboardRoute(user?: AuthUser | null) {
  if (!user) {
    return "/auth/login";
  }

  return roleDefinitions[user.role].dashboardRoute;
}

export function canAccessRoute(user: AuthUser | null, path: string) {
  const route = protectedRoutes.find((item) => path.startsWith(item.path));

  if (!route) {
    return true;
  }

  return Boolean(user && route.allowedRoles.includes(user.role));
}
