import type { ShoppingCategory, ShoppingItem, StatusFilter } from "@/types/shopping-item";

export type ShoppingFilters = { search: string; status: StatusFilter; category: ShoppingCategory | "all" };

export function filterItems(items: ShoppingItem[], filters: ShoppingFilters) {
  const query = filters.search.trim().toLocaleLowerCase();
  return items.filter((item) =>
    (!query || item.name.toLocaleLowerCase().includes(query)) &&
    (filters.status === "all" || (filters.status === "purchased" ? item.is_purchased : !item.is_purchased)) &&
    (filters.category === "all" || item.category === filters.category),
  );
}

export function sortItems(items: ShoppingItem[]) {
  return [...items].sort((a, b) => {
    if (a.is_purchased !== b.is_purchased) return Number(a.is_purchased) - Number(b.is_purchased);
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });
}

export function getSummary(items: ShoppingItem[]) {
  const purchased = items.filter((item) => item.is_purchased).length;
  const total = items.length;
  return { total, purchased, pending: total - purchased, percentage: total ? Math.round((purchased / total) * 100) : 0 };
}
