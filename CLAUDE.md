# Consulta Directa — Plataforma de Participación Ciudadana

## Stack
- **Framework:** Next.js 14 con App Router
- **Lenguaje:** TypeScript (strict mode)
- **Estilos:** Tailwind CSS + shadcn/ui (tema neutral, estilo new-york)
- **Animaciones:** Framer Motion (sutiles, no excesivas)
- **ORM:** Prisma con PostgreSQL + PostGIS
- **Auth:** NextAuth.js
- **Package Manager:** pnpm (NUNCA npm ni yarn)

## Convenciones de Código

### Estructura
- Sin carpeta `src/` — todo desde la raíz
- `app/(public)/` — landing, consultas activas, resultados públicos
- `app/(vote)/` — flujo de votación con verificación
- `app/(admin)/` — panel de gobierno
- `app/(dashboard)/` — dashboard de resultados y compromisos
- `components/ui/` — componentes shadcn/ui
- `lib/` — lógica de negocio y utilidades

### Idioma
- **UI (textos visibles):** Español
- **Código (variables, funciones, comentarios):** Inglés

### Seguridad y Privacidad
- NUNCA almacenar datos personales en texto plano — siempre hash (CURP, email, teléfono)
- Votos verificables criptográficamente vía Merkle tree
- Un voto por ciudadano verificado por consulta (enforced en DB con unique constraint)
- Resultados públicos e inmutables una vez cerrada la consulta

### Verificación Criptográfica
- Cada voto genera una hoja en el Merkle tree de la consulta
- El root hash del Merkle tree se publica al cerrar la consulta
- Cualquier ciudadano puede verificar que su voto fue contado sin revelar su identidad

### Comandos
```bash
pnpm dev          # Desarrollo local
pnpm build        # Build de producción
pnpm lint         # Lint
pnpm dlx prisma studio  # UI de base de datos
pnpm dlx prisma migrate dev  # Migraciones
```

### Reglas
- Usar `cn()` de `@/lib/utils` para combinar clases de Tailwind
- Importar componentes con alias `@/`
- Animaciones con Framer Motion: `motion.div`, transiciones suaves, duración 0.2-0.4s
- Validar inputs con Zod en API routes y server actions
- Usar Server Components por defecto, Client Components solo cuando sea necesario
