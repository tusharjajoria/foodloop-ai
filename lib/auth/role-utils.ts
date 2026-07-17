import type { AuthUser, BusinessType, UserRole } from "@/types/auth";
import { businessTypeDefinitions, roleDefinitions } from "@/lib/auth/roles";

export function getRoleDefinition(role: UserRole) {
  return roleDefinitions[role];
}

export function getBusinessTypeDefinition(businessType: BusinessType) {
  return businessTypeDefinitions[businessType];
}

export function isBusinessPartner(user?: AuthUser | null) {
  return user?.role === "business_partner";
}

export function getBusinessModules(user?: AuthUser | null) {
  if (!user?.businessType) {
    return [];
  }

  return businessTypeDefinitions[user.businessType].modules;
}

export function getBusinessTypeLabel(businessType?: BusinessType) {
  return businessType ? businessTypeDefinitions[businessType].label : "Business";
}
