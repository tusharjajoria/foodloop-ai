export type UserRole = "customer" | "business_partner" | "delivery_partner" | "admin";

export type BusinessType = "restaurant" | "hotel" | "caterer" | "bakery" | "grocery_store";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  businessType?: BusinessType;
};

export type SignupDraft = {
  name: string;
  email: string;
  password: string;
  role: UserRole | "";
  businessType?: BusinessType | "";
};

export type RoleDefinition = {
  label: string;
  description: string;
  dashboardRoute: string;
};

export type BusinessTypeDefinition = {
  label: string;
  description: string;
  modules: string[];
  groceryFlowEnabled: boolean;
};
