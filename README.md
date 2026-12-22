<p align="center">
  <img
    src="https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/Logo.png?tr=w-240,f-auto"
    alt="Logo Agropecuaria Tehuitzingo"
    width="180"
  />
</p>

# Agropecuaria Tehuitzingo 2.0

Plataforma web y catálogo digital de **Agropecuaria Tehuitzingo** versión 2.0 (Tehuitzingo, Puebla), orientada a la consulta de alimentos balanceados, medicamentos veterinarios, implementos y productos para mascotas, con atención directa vía WhatsApp.

- **Sitio en producción:** https://www.agropecuariatehuitzingo.com
- **API / Backend:** Desplegada en Render (prefijo `/api`, CORS restringido y `ValidationPipe`)
- **Frontend:** Desplegado en Vercel con DNS/redirección canónica (`308`) en Cloudflare

## Stack tecnológico

- **Frontend:** Next.js 16 (App Router, Turbopack, Cache Components, Partial Prefetching, `robots.tsx` y `sitemap.ts`), React, TypeScript, Tailwind CSS, Lucide Icons y React Icons.
- **Backend:** NestJS, TypeScript, `AdminApiKeyGuard` y Prisma ORM.
- **Base de datos:** PostgreSQL / Supabase (con configuración `prisma7.config.ts`).
- **Almacenamiento multimedia:** ImageKit.

## Identidad visual y UI/UX

- Diseño responsivo con soporte para **modo claro y oscuro** gobernado por variables CSS (`globals.css`).
- Paleta vigente: **Azul Klein** (`#002fa7` / `#1d4ed8` en dark), **Blanco Tiza** (`#f4f3ee` / `#faf9f6`) y **Amarillo institucional** (`#F8C23B` con texto oscuro `#0b132b` para contraste).

## Funcionalidades principales

- **Inicio (`/`):** Hero dinámico con pestañas, acceso a categorías principales, filtro rápido por especie, productos destacados, navegación rápida, ubicación en Google Maps y horarios de atención.
- **Catálogo (`/productos` y `/productos/[slug]`):** Búsqueda y filtrado por categoría, especie, marca o palabra clave, con vista detallada de producto.
- **Categorías (`/categorias`):** Cuatro líneas principales (*Alimentos balanceados*, *Implementos*, *Medicamentos veterinarios* y *Productos para mascotas*) con soporte para subcategorías futuras.
- **Marcas (`/marcas`):** Listado de proveedores y fabricantes con logotipos y enlace directo al catálogo filtrado.
- **Servicios (`/servicios`):** Información de servicios y asesoría, junto con una sección de testimonios.
- **Contacto (`/contacto`):** Formulario con envío directo a WhatsApp (`wa.me`) con mensaje estructurado (incluye precarga automática de `producto` y `sku` desde el catálogo), canales de atención, horarios, mapa embebido y preguntas frecuentes.

## Seguridad y auditoría

- **Rutas protegidas:** `/api/imports/*` y `/api/media/*` requieren el header `x-admin-api-key` validado con `timingSafeEqual` (`AdminApiKeyGuard`).
- **Validación de archivos:** `MediaController` restringe carga a `image/jpeg`, `image/png` y `image/webp` con límite de **5 MB**.
- **Dependencias:** Se corrigió la vulnerabilidad crítica de `cross-spawn` con `npm audit fix`. Las incidencias `high` restantes en `npm audit --omit=dev` corresponden a dependencias transitivas de Prisma (`effect` / `mysql2`) y se evitan cambios destructivos (`--force`) que rompan la versión en uso.

## Estructura del proyecto

```text
agropecuaria_tehuitzingo_2.0/
├── frontend/                  # Aplicación Next.js 16
│   └── app/
│       ├── layout.tsx         # Metadata global, tema y suppressHydrationWarning
│       ├── page.tsx           # Inicio (con Suspense para streaming de datos)
│       ├── robots.tsx
│       ├── sitemap.ts
│       ├── categorias/
│       ├── marcas/
│       ├── productos/
│       ├── servicios/
│       ├── contacto/
│       └── src/
│           ├── components/    # HomeShowcase, ContactForm, ProductCard, etc.
│           ├── lib/           # Cliente API y utilidades
│           └── types/         # Tipos de catálogo
├── backend/                   # API NestJS + Prisma
│   ├── prisma/
│   │   └── schema.prisma      # Esquema PostgreSQL
│   ├── prisma7.config.ts
│   └── src/
│       ├── common/
│       │   └── guards/        # AdminApiKeyGuard
│       └── modules/           # brands, categories, contact, imports, media, products, species
└── diagrama_entidad-relación.webp
```

## Modelo de datos

El esquema en PostgreSQL (gestionado con Prisma) contempla las siguientes entidades:

- `brands`, `categories` (jerárquica mediante `parent_id`), `species`
- `products`, `images`
- Tablas pivote: `product_species` y `product_images`
- `services` y `contact_requests`

## Variables de entorno

### Frontend (`frontend/.env`)
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Backend (`backend/.env`)
```env
DATABASE_URL=postgresql://usuario:password@host:5432/postgres
```

> NOTA: nunca subas archivos `.env` ni credenciales reales al repositorio.

## Instalación y ejecución local

### 1. Backend (NestJS)
```bash
cd backend
npm install
npx prisma generate
npm run start:dev
```

Para compilar a producción:
```bash
npm run build
```

### 2. Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```

Para compilar y probar el build de producción:
```bash
npm run build
npm run start
```

## Despliegue y contacto

Actualmente el formulario de contacto opera en modo **WhatsApp-first** para garantizar respuesta inmediata y máxima confiabilidad en producción. Los datos de catálogo se consumen desde la API NestJS utilizando **Partial Prerender (`◐`)** y límites de `<Suspense>` en las rutas dinámicas.

## Contribuciones y colaboraciones

Este repositorio es público y se aceptan sugerencias, correcciones o mejoras siguiendo este flujo de trabajo:

1. Haz un **Fork** del repositorio o crea una rama nueva a partir de `development` (por ejemplo: `backend/nombre-del-cambio`).
2. Realiza tus cambios y asegúrate de que el proyecto compile sin errores (`npm run build` en `backend/` y/o `frontend/`).
3. Nunca incluyas archivos `.env`, llaves privadas (`ADMIN_API_KEY`), credenciales ni datos sensibles.
4. Abre un **Pull Request (PR)** apuntando exclusivamente a la rama **`development`** (no directo a `main`), describiendo claramente qué cambiaste y por qué.
5. Los administradores del proyecto revisarán el PR y decidirán si se aprueba e integra. Solo el equipo administrador promueve los cambios de `development` hacia **`main`** (producción).

## Ubicación y horarios

- **Dirección:** Carretera Internacional S/N, Sección 1ra, Tehuitzingo, Puebla (entre el OXXO y la tienda Mi Super Rosy).
- **Horarios:**   
    - Lunes a viernes: 08:30 – 18:30
    - Sábado: 08:30 – 18:00
    - Domingo: 08:30 – 17:00