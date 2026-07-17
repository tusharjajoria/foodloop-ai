import { BarChart3, Leaf, IndianRupee, Utensils } from "lucide-react";
import type { AnalyticsMetric, FoodItem, Restaurant } from "@/types";

export const categories = ["Meals", "Bakery", "Desserts", "Groceries", "Donations"] as const;

export const foodItems: FoodItem[] = [
  {
    id: "paneer-thali",
    name: "Paneer Thali Combo",
    restaurant: "Green Bowl Kitchen",
    distance: "1.2 km",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
    category: "Meals",
    originalPrice: 260,
    discountedPrice: 89,
    expiresInMinutes: 118,
    rating: 4.8,
    quantity: "14 plates left",
    description: "Fresh paneer curry, dal, rice, salad, and two rotis packed for pickup.",
    tags: ["Veg", "Hot meal", "Pickup before 9:30 PM"]
  },
  {
    id: "artisan-croissants",
    name: "Artisan Croissant Box",
    restaurant: "Dough & Co.",
    distance: "2.4 km",
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=900&q=80",
    category: "Bakery",
    originalPrice: 420,
    discountedPrice: 149,
    expiresInMinutes: 310,
    rating: 4.7,
    quantity: "8 boxes left",
    description: "Assorted butter croissants and pain au chocolat from today's bake.",
    tags: ["Bakery", "Sealed", "Best by tomorrow"]
  },
  {
    id: "dessert-cups",
    name: "Premium Dessert Cups",
    restaurant: "Velvet Spoon",
    distance: "900 m",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
    category: "Desserts",
    originalPrice: 360,
    discountedPrice: 119,
    expiresInMinutes: 245,
    rating: 4.9,
    quantity: "12 cups left",
    description: "Sealed mousse, tiramisu, and fruit custard cups from a hotel buffet.",
    tags: ["Sealed", "Cold chain", "Hotel surplus"]
  }
];

export const restaurants: Restaurant[] = [
  {
    id: "green-bowl",
    name: "Green Bowl Kitchen",
    cuisine: "North Indian",
    distance: "1.2 km",
    rating: 4.8,
    savedMeals: 1280,
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "velvet-spoon",
    name: "Velvet Spoon Hotel",
    cuisine: "Buffet & desserts",
    distance: "900 m",
    rating: 4.9,
    savedMeals: 2110,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "dough-co",
    name: "Dough & Co.",
    cuisine: "Bakery",
    distance: "2.4 km",
    rating: 4.7,
    savedMeals: 764,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80"
  }
];

export const dashboardMetrics: AnalyticsMetric[] = [
  { label: "Revenue Recovered", value: "₹42,800", delta: "+18% this week", icon: IndianRupee },
  { label: "Food Saved", value: "386 kg", delta: "+72 kg today", icon: Utensils },
  { label: "Carbon Saved", value: "912 kg", delta: "CO2e avoided", icon: Leaf },
  { label: "Sell-through", value: "84%", delta: "+9% vs last week", icon: BarChart3 }
];

export const chartData = [
  { day: "Mon", value: 62 },
  { day: "Tue", value: 74 },
  { day: "Wed", value: 58 },
  { day: "Thu", value: 81 },
  { day: "Fri", value: 96 },
  { day: "Sat", value: 88 },
  { day: "Sun", value: 70 }
];
