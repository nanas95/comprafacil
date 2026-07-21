import { describe, expect, it } from "vitest";
import { filterItems, getSummary } from "@/lib/shopping/filters";
import { shoppingItemSchema } from "@/lib/validations/shopping-item";
import type { ShoppingItem } from "@/types/shopping-item";

const items: ShoppingItem[] = [
  { id: "1", name: "Leche", quantity: 2, category: "dairy", is_purchased: false, created_at: "2026-01-02T00:00:00Z", updated_at: "2026-01-02T00:00:00Z" },
  { id: "2", name: "Manzanas", quantity: 5, category: "produce", is_purchased: true, created_at: "2026-01-01T00:00:00Z", updated_at: "2026-01-01T00:00:00Z" },
];
describe("validación de productos", () => {
  it("rechaza un nombre demasiado corto", () => expect(shoppingItemSchema.safeParse({ name: "A", quantity: 1, category: "other" }).success).toBe(false));
  it("acepta un nombre válido y elimina espacios", () => expect(shoppingItemSchema.parse({ name: "  Café  ", quantity: 1, category: "beverages" }).name).toBe("Café"));
  it("rechaza cantidad menor que 1", () => expect(shoppingItemSchema.safeParse({ name: "Pan", quantity: 0, category: "bakery" }).success).toBe(false));
  it("rechaza cantidad mayor que 99", () => expect(shoppingItemSchema.safeParse({ name: "Pan", quantity: 100, category: "bakery" }).success).toBe(false));
  it("rechaza categoría inválida", () => expect(shoppingItemSchema.safeParse({ name: "Pan", quantity: 1, category: "wrong" }).success).toBe(false));
});
describe("filtros y resumen", () => {
  it("busca sin distinguir mayúsculas", () => expect(filterItems(items, { search: "LECHE", status: "all", category: "all" })).toHaveLength(1));
  it("filtra por estado", () => expect(filterItems(items, { search: "", status: "pending", category: "all" })).toEqual([items[0]]));
  it("filtra por categoría", () => expect(filterItems(items, { search: "", status: "all", category: "produce" })).toEqual([items[1]]));
  it("calcula pendientes, comprados y porcentaje", () => expect(getSummary(items)).toEqual({ total: 2, pending: 1, purchased: 1, percentage: 50 }));
});
