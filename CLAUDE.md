# Tienda de bolsos — instrucciones del proyecto

## Objetivo
Construir una tienda online multimarca de bolsos originales, con catálogo administrable, variantes por color, inventario independiente, carrito y pedidos por WhatsApp.

## Reglas obligatorias
- Antes de modificar, inspecciona la estructura y los cambios existentes.
- Conserva el trabajo previo; no borres ni reemplaces archivos sin necesidad.
- No inventes marcas, productos, precios, fotografías, políticas, datos de contacto ni disponibilidad.
- Usa contenido provisional claramente identificado hasta que el propietario suministre datos reales.
- No afirmes que una función está conectada si solo tiene interfaz visual.
- No publiques secretos, claves ni credenciales. Usa variables de entorno y mantén .env fuera de Git.
- Valida accesibilidad, responsive, estados vacíos, errores y formularios.
- Explica qué cambiaste, qué falta configurar y qué pruebas ejecutaste.
- Mantén commits pequeños y descriptivos.

## Producto
- Tienda multimarca, inicialmente pequeña.
- Categorías previstas: Hombre, Mujer y Niños.
- Ficha de producto con galería, referencia, descripción, materiales, medidas, precio y variantes.
- Cada variante de color debe tener imágenes e inventario propios.
- Carrito persistente y resumen de pedido para WhatsApp.
- Panel privado de administración con autenticación real antes de gestionar catálogo e inventario.

## Arquitectura prevista
- Next.js App Router + TypeScript.
- Tailwind CSS.
- Supabase para PostgreSQL, autenticación y almacenamiento cuando se configure.
- Vercel para despliegue cuando se configure.

## Pendientes de configuración
- Nombre comercial y logotipo.
- Número de WhatsApp Business.
- Marcas y productos reales, fotografías, precios y existencias.
- Proyecto y credenciales de Supabase.
- Proyecto de Vercel y dominio.

## Seguridad
- Nunca colocar claves privadas en el navegador.
- Aplicar autorización del lado servidor y políticas RLS en Supabase.
- No confiar en el precio ni el inventario enviados por el cliente al confirmar un pedido.
- El pedido por WhatsApp es una solicitud; la disponibilidad y confirmación deben validarse manualmente mientras no exista integración transaccional.
