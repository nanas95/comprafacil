"use client";
import { useState, type FormEvent } from "react";
import { CATEGORIES } from "@/lib/shopping/categories";
import { shoppingItemSchema } from "@/lib/validations/shopping-item";
import type { ShoppingItem, ShoppingItemInput } from "@/types/shopping-item";

type Props = { item?: ShoppingItem | null; onSave: (values: ShoppingItemInput) => Promise<void>; onCancel?: () => void };
const initial = { name: "", quantity: "1", category: "other" };

export function ShoppingForm({ item, onSave, onCancel }: Props) {
  const [values, setValues] = useState(() => item ? { name: item.name, quantity: String(item.quantity), category: item.category } : initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const isEditing = Boolean(item);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = shoppingItemSchema.safeParse(values);
    if (!parsed.success) { setErrors(Object.fromEntries(parsed.error.issues.map((issue) => [String(issue.path[0]), issue.message]))); return; }
    setErrors({}); setSaving(true);
    try { await onSave(parsed.data); if (!isEditing) setValues(initial); }
    finally { setSaving(false); }
  }
  const inputClass = "mt-1 w-full rounded-lg border bg-white px-3 py-2.5 text-sm shadow-sm";
  return <form onSubmit={submit} noValidate className={isEditing ? "space-y-3" : "grid gap-4 rounded-2xl border bg-white p-5 shadow-sm md:grid-cols-[1fr_120px_190px_auto] md:items-start"}>
    <div><label htmlFor={isEditing ? "edit-name" : "name"} className="text-sm font-semibold">Producto</label><input id={isEditing ? "edit-name" : "name"} value={values.name} maxLength={100} onChange={(e) => setValues({ ...values, name: e.target.value })} className={inputClass} placeholder="Ej. Leche" aria-describedby={errors.name ? "name-error" : undefined} />{errors.name && <p id="name-error" className="mt-1 text-sm text-red-700">{errors.name}</p>}</div>
    <div><label htmlFor={isEditing ? "edit-quantity" : "quantity"} className="text-sm font-semibold">Cantidad</label><input id={isEditing ? "edit-quantity" : "quantity"} type="number" min="1" max="99" inputMode="numeric" value={values.quantity} onChange={(e) => setValues({ ...values, quantity: e.target.value })} className={inputClass} aria-describedby={errors.quantity ? "quantity-error" : undefined} />{errors.quantity && <p id="quantity-error" className="mt-1 text-sm text-red-700">{errors.quantity}</p>}</div>
    <div><label htmlFor={isEditing ? "edit-category" : "category"} className="text-sm font-semibold">Categoría</label><select id={isEditing ? "edit-category" : "category"} value={values.category} onChange={(e) => setValues({ ...values, category: e.target.value })} className={inputClass}>{CATEGORIES.map((category) => <option key={category.value} value={category.value}>{category.label}</option>)}</select>{errors.category && <p className="mt-1 text-sm text-red-700">{errors.category}</p>}</div>
    <div className={isEditing ? "flex gap-2 pt-1" : "md:pt-6"}><button disabled={saving} className="w-full rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-60">{saving ? "Guardando…" : isEditing ? "Guardar" : "Agregar producto"}</button>{isEditing && <button type="button" onClick={onCancel} disabled={saving} className="rounded-lg border px-4 py-2.5 text-sm font-semibold">Cancelar</button>}</div>
  </form>;
}
