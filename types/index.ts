import type { LucideIcon } from "lucide-react";

export type FoodCategory = "Meals" | "Bakery" | "Desserts" | "Groceries" | "Donations";

export type FoodItem = {
  id: string;
  name: string;
  restaurant: string;
  distance: string;
  image: string;
  category: FoodCategory;
  originalPrice: number;
  discountedPrice: number;
  expiresInMinutes: number;
  rating: number;
  quantity: string;
  description: string;
  tags: string[];
};

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  distance: string;
  rating: number;
  savedMeals: number;
  image: string;
};

export type AnalyticsMetric = {
  label: string;
  value: string;
  delta: string;
  icon: LucideIcon;
};
