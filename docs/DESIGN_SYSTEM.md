# Sistema de diseño de Jav4Free

Guía para quien modifique la interfaz: dónde están los tokens, qué componentes existen, cómo se construye una página nueva y qué reglas de accesibilidad hay que mantener.

Dirección visual: oscura, minimalista, centrada en el vídeo y pensada primero para móvil. Pocos degradados, sombras y animaciones.

## 1. Dónde está cada cosa

| Archivo | Contenido |
| --- | --- |
| `assets/scss/_tokens.scss` | **Única fuente de tokens.** Variables Sass y su versión como propiedades CSS (`:root { --… }`). |
| `assets/scss/_bootstrap-theme.scss` | Pasa los tokens a las variables de Bootstrap y compila solo los módulos de Bootstrap que se usan. |
| `assets/scss/_base.scss` | Estilos globales: tipografía, foco visible, enlace "Skip to content", scrollbars, `prefers-reduced-motion`, iconos. |
| `assets/scss/_layout.scss` | Primitivas de maquetación: `.page`, `.page-section`, `.media-grid`, `.portrait-grid`, `.chip-list`. |
| `assets/scss/_admin.scss` | Estilos del dashboard, todos bajo `.admin-content`. |
| `assets/scss/main.scss` | Punto de entrada; importa los anteriores en orden. |
| `components/ui/*` | Componentes base reutilizables (prefijo `Ui`). |
| `components/*` | Componentes de dominio: tarjetas, navbar, sidebar, etc. |
| `dev/design-system.vue` | Catálogo visual en `/design-system`, **solo en `nuxi dev`** (no entra en el build de producción). |

Regla: los estilos de un componente van en su `<style scoped>` y usan `var(--…)`. No escribas colores, radios ni tiempos de transición literales; si falta un valor, añádelo como token en `_tokens.scss`.

## 2. Tokens

### Color (paleta Midnight Purple)

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-bg` | `#0D0D12` | Fondo de la página |
| `--color-surface` | `#16161F` | Tarjetas, sidebar, inputs |
| `--color-surface-elevated` | `#22222E` | Dropdowns, modales, botón secundario |
| `--color-surface-hover` / `--color-surface-elevated-hover` | mezcla / `#2C2C3A` | Hover de superficies |
| `--color-border` | `#292936` | Separadores y bordes decorativos |
| `--color-border-strong` | `#6B6B78` | Bordes de controles (inputs, selects, checkboxes) |
| `--color-primary` | `#8B5CF6` | Fondo de acciones principales, estado activo |
| `--color-primary-hover` | `#A78BFA` | Hover de botones primarios (aclara, ver §3) |
| `--color-primary-strong` | `#7C3AED` | Reservado; **no usar con texto encima** |
| `--color-primary-light` | `#A78BFA` | Texto y iconos de acento, anillo de foco |
| `--color-primary-subtle` | primario al 16 % | Fondo de elementos activos (sidebar, chips) |
| `--color-on-primary` | `#09090B` | Texto sobre primario y sobre rojo |
| `--color-text` | `#F4F4F5` | Texto principal |
| `--color-text-secondary` | `#A1A1AA` | Texto secundario, metadatos |
| `--color-text-disabled` | `#71717A` | Deshabilitado y etiquetas decorativas ("Ad") |
| `--color-success` / `warning` / `error` | `#22C55E` / `#F59E0B` / `#EF4444` | Estados; cada uno con su variante `*-subtle` para fondos |
| `--color-error-hover` | `#F87171` | Hover del botón de peligro |
| `--color-overlay` / `--color-scrim` | negro al 72 % / 80 % | Badges sobre imágenes / fondo del drawer |

### Tipografía

- **Inter Variable** auto-alojada (`@fontsource-variable/inter`); no se hace ninguna petición a Google Fonts.
- Tamaño base de 14 px (`--font-size-base`). Escala: `xs` 12, `sm` 13, `base` 14, `md` 16, `lg` 18, `xl` 20, `2xl` 24.
- Pesos: 400 / 500 / 600 / 700. Interlineados: `--line-height-tight` 1.25 y `--line-height-base` 1.5.

### Espaciado, radios y layout

- Espaciado en escala de 4 px: `--space-1` (4) … `--space-12` (48).
- Radios: `--radius-button` 8, `--radius-card` 10, `--radius-modal` 12, `--radius-sm`, `--radius-pill`.
- Layout:
  - `--navbar-height` 64px
  - `--sidebar-width` 240px y `--sidebar-width-collapsed` 72px
  - `--content-max-width` 1600px
  - `--content-padding`: 16px, 24px desde 768px
  - `--grid-gap` 16px
  - `--thumb-ratio` 16/9
  - `--control-height` 40px y `--control-height-sm` 32px

### Movimiento, sombras, foco y capas

- Movimiento: `--duration-fast` 150 ms y `--duration-base` 200 ms, con `--ease`. Anima solo `color`, `background-color`, `border-color`, `opacity` y `transform`.
- Una sola sombra, `--shadow-overlay`, para lo que flota (dropdown, drawer, modal).
- Foco: `--focus-ring-color`, `--focus-ring-width`, `--focus-ring-offset`.
- Capas: `--z-navbar` 1030, `--z-drawer` 1040, `--z-modal` 1055 (alineadas con Bootstrap).

### Integración con Bootstrap

Bootstrap se compila desde SCSS con las variables que salen de los tokens (`$primary`, fondos, bordes, radios, inputs, tablas, dropdown y modal), con `$enable-dark-mode: false` y sin el anillo de foco propio de Bootstrap: el foco es global (ver §6).

Solo se importan los módulos que se usan: reboot, type, grid, tables, forms, buttons, dropdown, alert, close, modal, utilities y helpers. Si un componente nuevo necesita otro módulo, añádelo en `_bootstrap-theme.scss`.

## 3. Decisiones de contraste (WCAG AA)

Medidas sobre los colores reales:

| Combinación | Ratio | Decisión |
| --- | --- | --- |
| `#09090B` sobre `#8B5CF6` (botón primario) | 4.7 | ✅ Texto oscuro en el botón primario. |
| `#09090B` sobre `#7C3AED` | 3.49 | ❌ Por eso el hover **aclara** a `#A78BFA` (7.31) en lugar de oscurecer. |
| `#8B5CF6` como texto sobre `#16161F` | 4.24 | ❌ El texto de acento usa `--color-primary-light` (`#A78BFA`). |
| `#A1A1AA` sobre `#0D0D12` / `#16161F` | 7.56 / 7.01 | ✅ Texto secundario. |
| `#A78BFA` sobre `#16161F` (texto de acento) | 6.6 | ✅ |
| `#292936` sobre `#0D0D12` | 1.35 | ❌ Demasiado bajo para controles: los inputs usan `--color-border-strong` (3.7 sobre el fondo, 3.4 sobre la superficie). |
| `#09090B` sobre `#EF4444` (peligro) | 5.29 | ✅ Hover `#F87171`: 7.19. |

`--color-text-disabled` (`#71717A`) solo se usa en elementos deshabilitados o decorativos, que WCAG excluye del requisito de contraste.

## 4. Componentes

### Base (`components/ui`, se usan como `<UiNombre>`)

| Componente | Para qué | Props principales |
| --- | --- | --- |
| `UiButton` | Toda acción con texto. Si recibe `to` renderiza `NuxtLink`, si recibe `href` un `<a>` y si no un `<button>`. | `variant` primary · secondary · ghost · danger; `size` sm · md · lg; `loading`, `disabled`, `block`; slots `icon` / `icon-end` |
| `UiIconButton` | Acción solo con icono. | `label` (**obligatorio**: se usa como `aria-label` y `title`), `variant` ghost · secondary · overlay, `size`, `to`, `pressed` |
| `UiInput` | Campo de texto con etiqueta asociada. | `v-model`, `label`, `hideLabel`, `hint`, `error` (añade `aria-invalid` y `aria-describedby`), slot `icon` |
| `UiChip` | Categorías, idols, filtros. | `to`, `variant` neutral · accent, `size`, `active` |
| `UiSectionHeader` | Título de página o de sección, con enlace o acciones opcionales. | `title`, `subtitle`, `level` (1–3), `id`, `to` + `linkLabel`, slot `actions` |
| `UiPagination` | Paginación con enlaces reales. Se oculta si solo hay una página. | `page`, `lastPage`, `to(p)` → ruta, `window`, `label` |
| `UiSkeleton` | Estado de carga. | `variant` video · idol · text |
| `UiEmptyState` | Estado vacío o de error. | `title`, `description`, `tone` neutral · error (`role="alert"`), slots `icon` y por defecto (acciones) |
| `UiModal` | Modal de Bootstrap con trampa de foco y cierre con Esc. Se abre con `useModal().show(id)`. | `id`, `title`, `description`, `size`, slot `footer` |

### De dominio (`components`)

- **`MediaThumb`**: imagen 16:9 (o 3:4 con `ratio="portrait"`) con carga diferida.
  - Crea el `<video>` de preview solo mientras `previewActive` está activo.
  - Si la imagen falla, también antes de la hidratación, la sustituye por un placeholder sintético.
- **`CardScene`**: tarjeta de vídeo de los listados.
  - Un único enlace, con el código en un badge y el título limitado a 2 líneas.
  - El preview se activa con hover o con foco de teclado.
  - El nivel del título se fija con `headingLevel`.
- **`CardJav`**: tarjeta destacada de la home. Pasa a horizontal con una *container query* (≥ 560 px de ancho propio).
- **`CardIdol`**: retrato 3:4 con las iniciales como placeholder.
- **`CardJavFull`**: panel de detalles de la página de vídeo, con el botón de favoritos (`aria-pressed`).
- **`VideoGrid`**: rejilla de `CardScene`, o `UiEmptyState` si no hay elementos.
  - Usa `headingLevel` 2 (por defecto) cuando va justo bajo el `h1`, y 3 dentro de una sección con `h2`.
- **`Navbar`**, **`SearchBar`**, **`Footer`**, **`ModalLogin`**, **`AppLogo`**: estructura de la web pública.
- **`SideBar`**: navegación del dashboard. 240 px, plegable a 72 px; en móvil es un drawer.
- **`AdSlot`**: zona de anuncio con su tamaño reservado, para que la página no salte al cargar.

Iconos: [Lucide](https://lucide.dev) importados uno a uno desde `@lucide/vue` (`import { Play } from '@lucide/vue'`). Tamaño 16–20 px. Los iconos decorativos no llevan etiqueta; los botones solo con icono usan `UiIconButton`.

## 5. Layouts y patrones de página

- **`layouts/default.vue`** (web pública): enlace "Skip to content", `Navbar` fija de 64 px, `<main id="main">`, `Footer` y el modal de login. No hay sidebar.
- **`layouts/admin.vue`** (dashboard): `SideBar` fija desde 1024 px; por debajo, barra superior con botón de menú y drawer. El estado plegado se guarda en la cookie `admin-sidebar-collapsed`.
- **Breakpoints** (mobile-first, `min-width`): 576 px (iconos → texto en acciones), 768 px (buscador en la barra y más padding) y 1024 px (navegación completa y sidebar fija). Se comprueban las vistas a 375, 768 y 1440 px.
- **Rejillas**: usa `.media-grid` (vídeos 16:9), `.media-grid--featured` (destacados) o `.portrait-grid` (idols). Las columnas salen solas con `auto-fill`/`auto-fit`; no uses las clases `col-*` para el contenido.

Esqueleto de una página pública nueva:

```vue
<template>
    <div class="page">
        <UiSectionHeader :level="1" title="Título" subtitle="Descripción breve." />
        <VideoGrid :items="items" empty-title="Nada por aquí todavía" />
        <UiPagination :page="page" :last-page="lastPage" :to="(p) => '/ruta/' + p" />
    </div>
</template>
```

### Estados

| Estado | Cómo |
| --- | --- |
| Cargando | Entre páginas, `NuxtLoadingIndicator` (barra de 2 px). Dentro de una página, `UiSkeleton`. |
| Vacío | `UiEmptyState`, con un título que dice qué falta y una acción si existe (p. ej. "Log in" en favoritos). |
| Error de carga | `throw loadFailedError()` (503). |
| No existe | `throw deadEndError()` (404). |
| Parámetros inválidos | `throw invalidParamsError()` (500). |

Los tres errores están en `utils/pageErrors.ts`, son `fatal` y los muestra `error.vue` con "Go to home" y "Try again".

## 6. Accesibilidad

- **Foco visible**: outline de 2 px en `--color-primary-light` con `:focus-visible`, global en `_base.scss`. No lo quites con `outline: none` salvo en contenedores que reciben foco por programa (`<main tabindex="-1">`).
- **Teclado**:
  - todo lo interactivo es un `<a>` o un `<button>` reales; no uses `div @click`;
  - menús y drawer se cierran con Esc y devuelven el foco al botón que los abrió;
  - el drawer cerrado lleva `visibility: hidden`, así que sus enlaces no entran en el orden de tabulación.
- **Nombres accesibles**:
  - los botones solo con icono usan `UiIconButton` (su `label` es obligatorio);
  - cada `<label>` tiene `for` apuntando a su input (lo hace `UiInput`; en el dashboard, con ids `f-…`).
- **Estructura**:
  - un `h1` por página, sin saltar niveles de encabezado;
  - landmarks: `header`, `nav`, `main`, `aside`, `footer`;
  - `aria-current="page"` en la navegación y la paginación.
- **Imágenes**: un `alt` descriptivo si aporta información; `alt=""` si el texto de al lado ya la describe (tarjetas).
- **Movimiento**: con `prefers-reduced-motion` se desactivan las transiciones y no se reproducen los previews en hover.
- **Contraste**: revisa §3 antes de introducir un color nuevo.

## 7. Media de prueba (placeholders)

`utils/placeholderMedia.ts` genera imágenes sintéticas y no explícitas: SVG en data URI con un degradado abstracto y una etiqueta, sin peticiones de red. Se usan:

- como fallback automático cuando falla una imagen real;
- en el catálogo `/design-system`;
- en **modo placeholder**, activándolo en `.env`:

  ```
  NUXT_PUBLIC_PLACEHOLDER_MEDIA=true
  ```

  En este modo:
  - todas las miniaturas y el póster del reproductor son sintéticos;
  - no se cargan vídeos, previews ni miniaturas VTT;
  - los anuncios se sustituyen por su caja vacía.

  Útil para desarrollo, demos y capturas. Está desactivado por defecto y no afecta a producción.

## 8. Checklist antes de hacer merge de un cambio visual

1. ¿Solo usa tokens (`var(--…)`) y componentes `Ui*` existentes?
2. ¿Se ve bien a 375, 768 y 1440 px?
3. ¿Se puede usar entero con teclado y el foco se ve siempre?
4. ¿Tiene sus estados de carga, vacío y error?
5. ¿Pasa `npx nuxi build`?
