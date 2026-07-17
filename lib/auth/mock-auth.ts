"use client";

import type { AuthUser, SignupDraft } from "@/types/auth";

const STORAGE_KEY = "foodloop_mock_auth_user";

const mockUsers: AuthUser[] = [
  { id: "customer-demo", name: "Tushar Customer", email: "customer@demo.test", role: "customer" },
  { id: "restaurant-demo", name: "Green Bowl Kitchen", email: "business@demo.test", role: "business_partner", businessType: "restaurant" },
  { id: "grocery-demo", name: "Green Basket Grocery", email: "grocery@demo.test", role: "business_partner", businessType: "grocery_store" },
  { id: "delivery-demo", name: "Delivery Partner", email: "delivery@demo.test", role: "delivery_partner" },
  { id: "admin-demo", name: "Marketplace Admin", email: "admin@demo.test", role: "admin" }
];

export function getMockUser() {
  if (typeof window === "undefined") {
    return null;
  }

  const rawUser = window.localStorage.getItem(STORAGE_KEY);
  return rawUser ? (JSON.parse(rawUser) as AuthUser) : null;
}

export function mockLogin(email: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = mockUsers.find((item) => item.email === normalizedEmail) ?? mockUsers[0];
  return persistMockUser(user);
}

export function mockSignup(draft: SignupDraft) {
  if (!draft.role) {
    throw new Error("A role is required for mock signup.");
  }

  const user: AuthUser = {
    id: `mock-${Date.now()}`,
    name: draft.name,
    email: draft.email,
    role: draft.role,
    businessType: draft.role === "business_partner" && draft.businessType ? draft.businessType : undefined
  };

  return persistMockUser(user);
}

export function mockLogout() {
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event("foodloop-auth-change"));
}

function persistMockUser(user: AuthUser) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  window.dispatchEvent(new Event("foodloop-auth-change"));
  return user;
}
