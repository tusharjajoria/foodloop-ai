import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function SearchBar({ placeholder = "Search restaurants, meals, desserts..." }: { placeholder?: string }) {
  return <Input icon={<Search className="h-4 w-4" />} placeholder={placeholder} />;
}
