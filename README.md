<p align="center">
  <img
    src="https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/Logo.png?tr=w-240,f-auto"
    alt="Logo Agropecuaria Tehuitzingo"
    width="180"
  />
</p>

# Agropecuaria Tehuitzingo 2.0

Plataforma web y catálogo digital de **Agropecuaria Tehuitzingo** (Tehuitzingo, Puebla), orientada a la consulta de alimentos balanceados, medicamentos veterinarios, implementos y productos para mascotas, con atención directa vía WhatsApp.

## Stack tecnológico

- **Frontend:** Next.js 16 (Turbopack, Cache Components y Partial Prefetching), React, TypeScript, Tailwind CSS y Lucide Icons.
- **Backend:** NestJS, TypeScript y Prisma ORM.
- **Base de datos:** PostgreSQL (Supabase).
- **Almacenamiento multimedia:** ImageKit.

## Funcionalidades principales

- **Inicio (`/`):** Hero dinámico con pestañas, acceso a categorías principales, filtro rápido por especie, productos destacados, navegación rápida, ubicación en Google Maps y horarios de atención.
- **Catálogo (`/productos` y `/productos/[slug]`):** Búsqueda y filtrado por categoría, especie, marca o palabra clave, con vista detallada de producto.
- **Categorías (`/categorias`):** Cuatro líneas principales (*Alimentos balanceados*, *Implementos*, *Medicamentos veterinarios* y *Productos para mascotas*) con soporte para subcategorías.
- **Marcas (`/marcas`):** Listado de proveedores y fabricantes con logotipos y enlace directo al catálogo filtrado.
- **Servicios (`/servicios`):** Información de servicios y asesoría, junto con una sección de testimonios en marquee infinito.
- **Contacto (`/contacto`):** Formulario con envío directo a WhatsApp (`wa.me`) con mensaje estructurado (incluye precarga automática de `producto` y `sku` desde el catálogo), canales de atención, horarios, mapa embebido y preguntas frecuentes.
- **UI/UX:** Diseño responsivo con soporte para modo claro y oscuro.

## Estructura del proyecto

```text
agropecuaria_tehuitzingo_2.0/
├── frontend/                  # Aplicación Next.js 16
│   └── app/
│       ├── layout.tsx         # Metadata global (título e icono)
│       ├── page.tsx           # Inicio (con Suspense para streaming de datos)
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
│   └── src/
│       └── modules/           # Módulos (products, contact, etc.)
└── diagrama_entidad-relación.webp
```

## Modelo de datos

El esquema en PostgreSQL (gestionado con Prisma) contempla las siguientes entidades:

- `brands`, `categories` (jerárquica mediante `parent_id`), `species`
- `products`, `images`
- Tablas pivote: `product_species` y `product_images`
- `services` y `contact_requests`

![Diagrama entidad-relación](./diagrama_entidad-relación.webp)

## Variables de entorno

### Frontend (`frontend/.env`)
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Backend (`backend/.env`)
```env
DATABASE_URL=postgresql://usuario:password@host:5432/postgres
```

> Nunca subas archivos `.env` ni credenciales reales al repositorio.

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

## Ubicación y horarios

- **Dirección:** Carretera Internacional S/N, Sección 1ra, Tehuitzingo, Puebla (entre el OXXO y la tienda Mi Super Rosy).
- **Horarios:**
  - Lunes a viernes: 08:00 – 19:00
  - Sábado y domingo: 08:30 – 16:00