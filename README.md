# Landing de Fogata

Next.js 16, three.js. Todo estático, en 8 idiomas: inglés en `/`, los demás en `/es`, `/pt`, `/fr`, `/de`, `/it`, `/ja`, `/ko`.

```bash
npm install
npm run dev
```

## Para lanzar
Variables de entorno (o los valores por defecto de `lib/sitio.ts`):
- `NEXT_PUBLIC_SITE_URL`: el dominio final, sin barra al final. De acá salen canonical, hreflang, sitemap y Open Graph.
- `NEXT_PUBLIC_APP_STORE_URL`: el link del App Store. Mientras esté vacío, los botones dicen "Muy pronto" y ofrecen un correo.

- `RESEND_API_KEY`: clave de Resend con acceso completo. Con ella los botones abren la lista de espera; sin ella ofrecen un correo. Después de cargarla hay que volver a publicar.

La lista de espera no usa base de datos: `app/api/lista/route.ts` guarda cada correo como contacto de Resend. Si en Resend existe la propiedad `idioma`, también guarda en qué idioma se anotó.

## Dónde está cada cosa
- `lib/textos.ts`: todos los textos. `lib/catalogo.ts`: edificios y reglas, iguales a las de la app.
- `lib/escena.ts`: la isla 3D. `components/Pueblo.tsx`: hero y capítulos del scroll.
- `scripts/modelos.py` y `scripts/modelos.mjs`: pasan los USDZ de la app a `public/3d` (necesitan `usd-core`, `@gltf-transform/*` y `meshoptimizer`).
- `scripts/og.py`: rehace las imágenes para compartir de `public/og`.
- `IDENTITY.md`: colores, tipografías y reglas de diseño.
