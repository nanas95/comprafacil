# CompraFácil

Aplicación web responsive para una lista de compras compartida, construida con Next.js, TypeScript, Tailwind CSS, Supabase y Zod.

> **Aviso de seguridad:** esta versión usa una lista compartida y no debe almacenar información privada. Cualquier persona con acceso a la aplicación puede ver y modificar la lista.

## Características

- Alta, edición, eliminación y marcado de productos como comprados.
- Búsqueda insensible a mayúsculas, filtros de estado y categoría, y resumen con progreso.
- Confirmación antes de eliminar productos o limpiar los comprados.
- Validación reutilizable con Zod, mensajes de error, estados de carga, vacíos y de conexión.
- Esquema SQL con RLS explícito y políticas públicas educativas.

## Captura

Agrega aquí una captura de la aplicación una vez desplegada.

## Requisitos e instalación local

Necesitas Node.js 20+ y una cuenta/proyecto de Supabase. Desde la raíz:

```bash
npm install
copy .env.example .env.local
npm run dev
```

En macOS/Linux usa `cp .env.example .env.local`. Completa `.env.local` con los valores de **Supabase > Project Settings > API**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-clave-anon-publica
```

No uses ni expongas `SUPABASE_SERVICE_ROLE_KEY`. `.env.local` está ignorado por Git.

## Base de datos Supabase

1. Crea un proyecto en Supabase.
2. Abre **SQL Editor**, copia y ejecuta [`supabase/migrations/202607170001_create_shopping_items.sql`](supabase/migrations/202607170001_create_shopping_items.sql).
3. Opcionalmente, ejecuta [`supabase/seed.sql`](supabase/seed.sql) para cargar ejemplos. No borra datos automáticamente.
4. Copia URL y clave pública anónima en `.env.local`.

La migración conserva RLS habilitado e instala políticas públicas para `anon` (select, insert, update y delete). Son adecuadas solo para este ejercicio sin autenticación; sustitúyelas por políticas vinculadas a usuarios antes de guardar contenido privado.

## Comandos

```bash
npm run dev
npm run lint
npm run typecheck
npm run test
npm run build
npm run start
```

## GitHub y Vercel

Inicializa y sube el proyecto cuando quieras (no se han creado commits automáticamente):

```bash
git init
git add .
git commit -m "chore: initialize shopping list project"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/comprafacil.git
git push -u origin main
```

En Vercel: crea una cuenta, **Add New > Project**, importa el repositorio, conserva el preset Next.js y añade `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` en **Settings > Environment Variables** para Production, Preview y Development. Pulsa **Deploy**. Prueba crear un producto en la URL publicada; si funciona, la conexión está lista. Para cambios posteriores, haz `git push` para redeplegar o usa **Redeploy** en Vercel.

## Solución de problemas

- Si aparece un aviso de configuración, verifica que `.env.local` exista y reinicia `npm run dev`.
- Si la lista no carga, confirma que ejecutaste la migración, que la URL/clave son del mismo proyecto y que las políticas RLS existen.
- Si Vercel no conecta, revisa que las variables se hayan añadido al entorno de Production y vuelve a desplegar.

## Limitaciones y siguientes pasos

No hay autenticación, aislamiento de listas, sincronización en tiempo real ni historial de cambios. Para producción, añade Supabase Auth, políticas por `auth.uid()`, listas por usuario/hogar, auditoría y suscripciones Realtime.

Commits sugeridos: `feat: add Supabase shopping items schema`, `feat: implement shopping list CRUD`, `feat: add filters and list summary`, `test: add shopping list validation tests`, `docs: add setup and deployment guide`.
