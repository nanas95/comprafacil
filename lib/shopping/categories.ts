import type { ShoppingCategory } from "@/types/shopping-item";

export const CATEGORIES: ReadonlyArray<{ value: ShoppingCategory; label: string }> = [
  { value: "produce", label: "Frutas y vegetales" },
  { value: "dairy", label: "Lácteos" },
  { value: "meat", label: "Carnes" },
  { value: "bakery", label: "Panadería" },
  { value: "frozen", label: "Congelados" },
  { value: "beverages", label: "Bebidas" },
  { value: "household", label: "Hogar" },
  { value: "personal_care", label: "Cuidado personal" },
  { value: "other", label: "Otros" },
];

export function categoryLabel(category: ShoppingCategory) {
  return CATEGORIES.find((item) => item.value === category)?.label ?? "Otros";
}
