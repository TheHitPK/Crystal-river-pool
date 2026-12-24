# CLAUDE.md — Crystal River Pools TX

Sitio web de **Crystal River Pools TX** (construcción, remodelación, reparación y mantenimiento de piscinas en Houston, Katy, Fulshear, Brookshire y Richmond, TX). Migrado desde WordPress/Elementor a **Astro 7 + Tailwind CSS 4**, sitio 100 % estático.

## Idioma
- Responder al usuario **en español**.
- El **contenido de la página es en inglés** (como el sitio original). No traducir textos de la web.

## Flujo de trabajo
- **Hacer un commit por cada sección o módulo** terminado (mensajes estilo Conventional Commits: `feat(home): …`, `fix(form): …`). Un commit = un cambio coherente; no mezclar secciones.
- Antes de commitear: `npm run build` (incluye `astro check`) debe dar **0 errores y 0 warnings**.
- Usar la skill **UI/UX Pro Max** (`.claude/skills/ui-ux-pro-max`) para decisiones de diseño:
  `python .claude/skills/ui-ux-pro-max/scripts/search.py "<consulta>" --domain ux|style|typography|landing` o `--stack astro`.
  (Ejecutar sin `-I`: el script importa módulos de su propia carpeta.)

## Comandos
```bash
npm install
npm run dev       # servidor de desarrollo (http://localhost:4321)
npm run build     # astro check + build estático a dist/
npm run preview   # sirve dist/
npm run images    # descarga las imágenes de WordPress a public/wp-content/uploads
npm run images -- --from "<carpeta wp-content/uploads de un backup>"   # o las copia desde un backup
```

## Estructura
```
src/
  data/site.ts           # TODO el contenido: negocio, nav, servicios, extras, FAQ, galería…
  data/servicePages.ts   # contenido de las 4 páginas de servicio
  data/media.ts          # up('2026/03/x.jpg') → copia local si existe, si no URL de WordPress
  styles/global.css      # tokens de marca (@theme static), componentes .btn/.card/.field, reveal, keyframes
  scripts/main.ts        # interacciones globales (reveal, contadores, ripple, header, dropdown, menú móvil)
  layouts/Layout.astro   # <head> SEO + JSON-LD LocalBusiness, Header, Footer, MobileCallBar
  components/            # Header, Footer, QuoteForm, Gallery, Waves, Bubbles, WaterCaustics, PageHero, …
  components/home/       # secciones de la home (Hero, Financing, Experts, Services, Contact, Extras, AboutTabs)
  pages/index.astro, [service].astro, additional-services.astro, call-now.astro, 404.astro
scripts/fetch-images.mjs # migración de imágenes
```
- **El contenido se edita en `src/data/`**, no en los componentes.
- Rutas = slugs originales de WordPress: `/pool-construction/`, `/pool-maintenance/`, `/pool-remodeling/`, `/pool-repair/`, `/additional-services/`, `/call-now/`.
- Anclas que deben seguir existiendo: `#hero-section`, `#our-services`, `#contact`, `#about-us`, `#faq`, `#gallery` y en additional-services `#green-pool`, `#filter`, `#equipment`, `#lighting`, `#remodeling`, `#heating-and-cooling`.

## Marca (usar SOLO estos colores — vienen del kit de Elementor)
| Token Tailwind | Hex | Uso |
|---|---|---|
| `logo` | `#15246D` | color del logo, títulos destacados |
| `brand` / `brand-hover` / `brand-light` | `#004785` / `#005395` / `#1f6cae` | primario, botones |
| `ocean-900/700/500/400/200` | `#0b4a82` `#1183a7` `#1a9fd9` `#21c2f8` `#8ed1fc` | escala de azules |
| `teal` | `#33CCCC` | acentos (íconos) |
| `cta` / `cta-light` | `#23804f` / `#2e9e6a` | botón verde "Call Now" (`cta` cumple contraste AA) |
| `mist`, `deep` | `#f2f9fe`, `#0a1640` | fondos claros / oscuros derivados |

Tipografía: **Outfit** (títulos, `font-display`) + **Plus Jakarta Sans** (texto), self-hosted vía `@fontsource-variable`.
Texto: `slate-900` títulos, `slate-600/700` cuerpo (nunca más claro que slate-600 sobre blanco).

## Reglas de UI/UX (de UI/UX Pro Max)
- Íconos solo SVG (`components/Icon.astro`), nunca emojis.
- Áreas táctiles ≥ 44 px (`min-h-11`), `cursor-pointer`, foco visible (`:focus-visible` global).
- Transiciones 150–300 ms en micro-interacciones; animar solo `transform`/`opacity`.
- **`prefers-reduced-motion` siempre respetado** (global.css + cada script).
- Escala z-index: `--z-base 10`, `--z-dropdown 20`, `--z-header 30`, `--z-callbar 40`, `--z-modal 50`.
- Probar en 375, 768, 1024 y 1440 px; sin scroll horizontal.

## Animaciones de agua
- `WaterCaustics.astro`: shader WebGL (cáusticas + ondas con el puntero). Se pausa fuera de pantalla / pestaña oculta, frame fijo con reduced-motion, fallback CSS sin WebGL. **La salida del shader debe estar `clamp`eada** (un valor >1 blanqueó el hero una vez).
- `Waves.astro`: olas SVG en bucle perfecto (el número de ondas por 1440 px debe ser entero). `tones` para capas en azules de marca.
- `Bubbles.astro`, `.ripple` en `.btn`, `.shine` en imágenes, `.water-text`, tarjetas "liquid fill" en estadísticas.
- Reveal al hacer scroll: atributo `data-reveal` (`left|right|zoom`) + `--reveal-delay`. El estado oculto solo aplica con `html.js`, así el contenido nunca queda invisible sin JS.

## Lo que está oculto se queda oculto
Reglas de visibilidad heredadas del sitio original — **no cambiarlas**:
- Páginas en **borrador** en WordPress (About Us, Our Gallery, Our Prices): **no se publican** (no hay ruta).
- En `/pool-construction/` y `/pool-repair/`: el título "… in Katy, Fulshear & Brookshire, TX" solo en móvil/tablet (`lg:hidden`) y el bloque intro solo en desktop (`hidden lg:block`) → `mobileHeading` / `introDesktopOnly` en `servicePages.ts`.
- Botón "Call Now" dentro de los formularios: oculto en desktop (`lg:hidden`).
- "Vision Statement" de la pestaña About Us: no se muestra.

## Formularios
- `QuoteForm.astro` envía a **Web3Forms** si existe `PUBLIC_WEB3FORMS_KEY` (ver `.env.example`; el destino es info@crystalriverpoolstx.com). Sin clave, abre el cliente de correo con la solicitud prellenada (mailto).
- Enlaces con `data-service="<Servicio>"` preseleccionan el servicio del formulario (también entre páginas, vía sessionStorage). El valor debe existir en `quoteServices`.

## Datos privados
- `crystalriverpoolstx.WordPress.*.xml` contiene **leads de clientes** y correos de la cuenta: está en `.gitignore`. **Nunca commitearlo** ni copiar datos de leads al sitio.
- No inventar reseñas/testimonios: la sección Reviews enlaza a Google.

## Datos del negocio
Tel. (832) 853-0314 (`tel:+18328530314`) · info@crystalriverpoolstx.com · Lun–Vie 8:00–18:00, Sáb 8:00–12:00 · TikTok @crystalriverpools · Instagram @crystal_riverpoolstx · Facebook (id 61576791946081) · Financiamiento: HFS Financial y Lyon Financial.

## Pendientes conocidos
- Imágenes: las 68 usadas están copiadas en `public/wp-content/uploads` (desde el backup `imagenes.zip`, ignorado en git). Si una copia local falla, un script inline en `Layout.astro` reintenta una vez desde la URL original de WordPress (respaldo). Al agregar imágenes nuevas en `src/data/`, volver a correr `npm run images -- --from <backup>`.
- Configurar `PUBLIC_WEB3FORMS_KEY` en el hosting.
