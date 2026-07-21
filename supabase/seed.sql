-- Datos de ejemplo opcionales. Ejecútalo manualmente después de la migración.
insert into public.shopping_items (name, quantity, category, is_purchased) values
  ('Leche', 2, 'dairy', false),
  ('Pan', 1, 'bakery', false),
  ('Manzanas', 6, 'produce', false),
  ('Café', 1, 'beverages', true),
  ('Detergente', 1, 'household', false);
