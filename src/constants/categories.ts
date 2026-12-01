import type Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";

type IconName = ComponentProps<typeof Ionicons>["name"];

export type CategoryId =
  | "food"
  | "transport"
  | "shopping"
  | "bills"
  | "fun"
  | "health"
  | "other";

export type Category = {
  id: CategoryId;
  label: string;
  icon: IconName;
  color: string;
};

export const CATEGORIES: Category[] = [
  { id: "food", label: "Food", icon: "fast-food-outline", color: "#F59E0B" },
  {
    id: "transport",
    label: "Transport",
    icon: "car-outline",
    color: "#06B6D4",
  },
  {
    id: "shopping",
    label: "Shopping",
    icon: "bag-handle-outline",
    color: "#EC4899",
  },
  { id: "bills", label: "Bills", icon: "receipt-outline", color: "#8B5CF6" },
  {
    id: "fun",
    label: "Fun",
    icon: "game-controller-outline",
    color: "#10B981",
  },
  { id: "health", label: "Health", icon: "medkit-outline", color: "#EF4444" },
  {
    id: "other",
    label: "Other",
    icon: "ellipsis-horizontal-circle-outline",
    color: "#64748B",
  },
];

export function getCategory(id: string): Category {
  return (
    CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1]
  );
}
