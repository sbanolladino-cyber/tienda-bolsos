# SOLVIBEL

Tienda online multimarca de bolsos y accesorios.

## Tecnología
- Next.js 15 + React 19 + TypeScript
- Supabase: PostgreSQL, Auth y Storage
- Vercel: despliegue

## Preparación de Supabase
1. Crea un proyecto en https://supabase.com.
2. Abre SQL Editor y ejecuta el archivo `supabase/schema.sql` completo.
3. En Authentication, crea el usuario que será administrador.
4. En SQL Editor, asigna el rol de administrador a ese usuario:
   `insert into public.profiles (id, full_name, role) values ('UUID_DEL_USUARIO', 'Administrador', 'admin');`
   Sustituye el UUID por el ID del usuario creado en Authentication.
5. Copia Project URL y anon/public key desde Project Settings > API.

## Variables de entorno
Crea `.env.local` a partir de `.env.example`:
```
NEXT_PUBLIC_SUPABASE_URL=URL_DE_TU_PROYECTO
NEXT_PUBLIC_SUPABASE_ANON_KEY=CLAVE_PUBLICA_ANON
```
No publiques claves privadas ni las envíes por chat.

## Desarrollo
```bash
npm install
npm run dev
``
Abre http://localhost:3000. Panel: http://localhost:3000/admin/login.

## Estado de implementación
- Identidad visual SOLVIBEL aplicada.
- Catálogo público lee productos publicados desde Supabase.
- Ficha dinámica de producto.
- Acceso de administrador con Supabase Auth y verificación de rol.
- Panel inicial para crear productos, inventario inicial, fotografía principal, publicar/ocultar y eliminar.
- Pedidos, carrito/checkout por WhatsApp, edición avanzada de productos, variantes completas, ajustes de tienda y pruebas de despliegue siguen en desarrollo/configuración.

Los productos y datos reales se agregan desde el panel. No se inventan precios, marcas ni inventario.
