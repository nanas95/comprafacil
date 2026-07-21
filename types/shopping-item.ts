export const CATEGORY_VALUES = [
  "produce", "dairy", "meat", "bakery", "frozen", "beverages", "household", "personal_care", "other",
] as const;

export type ShoppingCategory = (typeof CATEGORY_VALUES)[number];
export type ShoppingItem = {
  id: string;
  name: string;
  quantity: number;
  category: ShoppingCategory;
  is_purchased: boolean;
  created_at: string;
  updated_at: string;
};

export type ShoppingItemInput = Pick<ShoppingItem, "name" | "quantity" | "category">;
export type StatusFilter = "all" | "pending" | "purchased";
