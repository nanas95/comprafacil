import { getSupabaseClient } from "@/lib/supabase/client";
import type { ShoppingItem, ShoppingItemInput } from "@/types/shopping-item";

function database() {
  const result = getSupabaseClient();
  if (!result.client) throw new Error(result.error ?? "No se pudo conectar con Supabase.");
  return result.client;
}

export async function fetchItems() {
  const { data, error } = await database().from("shopping_items").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data as ShoppingItem[];
}
export async function createItem(values: ShoppingItemInput) {
  const { data, error } = await database().from("shopping_items").insert(values).select().single();
  if (error) throw error;
  return data as ShoppingItem;
}
export async function updateItem(id: string, values: Partial<ShoppingItemInput & Pick<ShoppingItem, "is_purchased">>) {
  const { data, error } = await database().from("shopping_items").update(values).eq("id", id).select().single();
  if (error) throw error;
  return data as ShoppingItem;
}
export async function removeItem(id: string) {
  const { error } = await database().from("shopping_items").delete().eq("id", id);
  if (error) throw error;
}
export async function removePurchased() {
  const { error } = await database().from("shopping_items").delete().eq("is_purchased", true);
  if (error) throw error;
}
