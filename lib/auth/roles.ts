import type { BusinessType, BusinessTypeDefinition, RoleDefinition, UserRole } from "@/types/auth";

export const USER_ROLES = {
  customer: "customer",
  businessPartner: "business_partner",
  deliveryPartner: "delivery_partner",
  admin: "admin"
} as const satisfies Record<string, UserRole>;

export const BUSINESS_TYPES = {
  restaurant: "restaurant",
  hotel: "hotel",
  caterer: "caterer",
  bakery: "bakery",
  groceryStore: "grocery_store"
} as const satisfies Record<string, BusinessType>;

export const roleDefinitions: Record<UserRole, RoleDefinition> = {
  customer: {
    label: "Customer",
    description: "Buy discounted surplus food from nearby food businesses.",
    dashboardRoute: "/dashboard/customer"
  },
  business_partner: {
    label: "Business Partner",
    description: "Upload surplus food and manage marketplace orders.",
    dashboardRoute: "/dashboard/business"
  },
  delivery_partner: {
    label: "Delivery Partner",
    description: "View pickup assignments and delivery activity.",
    dashboardRoute: "/dashboard/delivery"
  },
  admin: {
    label: "Admin",
    description: "Review marketplace access and operational health.",
    dashboardRoute: "/dashboard/admin"
  }
};

export const businessTypeDefinitions: Record<BusinessType, BusinessTypeDefinition> = {
  restaurant: {
    label: "Restaurant",
    description: "Core surplus upload flow for prepared food.",
    modules: ["Upload surplus food", "Active orders", "Revenue recovered"],
    groceryFlowEnabled: false
  },
  hotel: {
    label: "Hotel",
    description: "Core surplus upload flow for hotel kitchens and buffets.",
    modules: ["Upload surplus food", "Active orders", "Revenue recovered"],
    groceryFlowEnabled: false
  },
  caterer: {
    label: "Caterer",
    description: "Core surplus upload flow for event and batch food.",
    modules: ["Upload surplus food", "Active orders", "Revenue recovered"],
    groceryFlowEnabled: false
  },
  bakery: {
    label: "Bakery",
    description: "Core surplus flow with longer shelf-life eligibility.",
    modules: ["Upload surplus food", "Active orders", "Shelf-life eligible items"],
    groceryFlowEnabled: true
  },
  grocery_store: {
    label: "Grocery Store",
    description: "Purchase eligible sealed and longer shelf-life surplus.",
    modules: ["Eligible surplus catalog", "Wholesale purchases", "Shelf-life review"],
    groceryFlowEnabled: true
  }
};

export const signupRoles: UserRole[] = ["customer", "business_partner", "delivery_partner"];

export const businessSignupTypes: BusinessType[] = ["restaurant", "hotel", "caterer", "bakery", "grocery_store"];
