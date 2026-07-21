import { z } from "zod";
import { CATEGORY_VALUES } from "@/types/shopping-item";

export const shoppingItemSchema = z.object({
  name: z.string().trim().min(2, "Escribe al menos 2 caracteres.").max(100, "Máximo 100 caracteres."),
  quantity: z.coerce.number().int("La cantidad debe ser un número entero.").min(1, "La cantidad mínima es 1.").max(99, "La cantidad máxima es 99."),
  category: z.enum(CATEGORY_VALUES, { message: "Selecciona una categoría válida." }),
});

export type ShoppingItemFormValues = z.input<typeof shoppingItemSchema>;
