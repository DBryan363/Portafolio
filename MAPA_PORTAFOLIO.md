# Mapa del código del portafolio

Raíz del repositorio: `/home/user/Portafolio`

El repositorio tiene dos partes que se conectan:

1. **Pipeline de datos (Python)** en `projects/01-data-bi/`: genera datos ficticios, los carga en una base de datos y calcula los indicadores (KPIs).
2. **Sitio web (Next.js)** en `site/`: lee los KPIs ya calculados y muestra el portafolio en español e inglés.

El enlace entre las dos partes es un único archivo: `site/data/kpis.json`. El pipeline lo escribe y el sitio lo lee al compilar.

```
generate_data.py → CSV → build_warehouse.py (DuckDB + schema.sql + kpis.sql) → site/data/kpis.json → sitio (Next.js) → GitHub Pages
```

---

## 1. Raíz del repositorio

| Ruta | Qué es | Cuándo tocarlo |
|---|---|---|
| `CLAUDE.md` | Contexto del proyecto para cualquier sesión nueva: objetivo, reglas, estado actual y próximos pasos. | Al cambiar el estado de un proyecto o las reglas de trabajo. |
| `README.md` | Tabla de proyectos (01–06) con su estado y comandos para ejecutar el proyecto 01. | Al cambiar el estado de un proyecto. |
| `docs/decisions.md` | Registro de decisiones técnicas (dominio bancario, datos sintéticos, DuckDB, GitHub Pages, AWS free tier). | Al tomar una decisión nueva. |
| `infra/` | Reservado para infraestructura como código (proyecto 04). Está vacío. | Cuando empiece el proyecto 04. |
| `.gitignore` | Excluye `.venv/`, cachés de Python, `node_modules/`, `.env` y los datos generados en `projects/*/data/` (salvo `.gitkeep`). | Raramente. |
| `.github/workflows/ci.yml` | Integración continua: en cada push y pull request ejecuta lint de Python, tests del proyecto 01, lint, tipos y build del sitio. | Al añadir un proyecto o cambiar comprobaciones. |
| `.github/workflows/pages.yml` | Despliegue (`deploy-web`): solo en la rama por defecto o manualmente. Regenera los KPIs, compila el sitio y lo publica en GitHub Pages. | Al cambiar la forma de publicar. |

> Nota: CLAUDE.md menciona carpetas `projects/02-…` a `06-…` como “placeholders”, pero en el repositorio solo existe `projects/01-data-bi/`. Los proyectos 02–06 existen únicamente como fichas en `site/content/projects/`.

---

## 2. Proyecto 01 — Pipeline de datos (`projects/01-data-bi/`)

### 2.1 Código Python (`src/`)

#### `src/generate_data.py` — crea los datos sintéticos
- **Constantes al inicio** (aquí se cambian las proporciones):
  - `SEGMENTS`: Mass 65 %, Affluent 27 %, Private 8 %.
  - `PRODUCTS`: Checking, Savings, Credit Card, Personal Loan, Mortgage.
  - `CHANNELS`: Branch, Mobile, Web, ATM (con pesos 10/45/30/15 %).
  - `CATEGORIES`: Groceries, Utilities, Travel, Dining, Salary, Transfer, Retail, Healthcare.
  - `START`, `END`: periodo 2024-01-01 a 2025-12-31.
- **`generate(n_customers=5000, seed=42)`** — función principal. Devuelve tres tablas (`customers`, `accounts`, `transactions`):
  - Clientes: segmento, edad, ingreso anual (distribución log-normal según segmento), región, fecha de alta.
  - Cuentas: entre 1 y 4 productos por cliente, con saldo.
  - Transacciones: 40 por cuenta, con fecha, importe, categoría y canal.
  - **Señal de churn plantada:** una fórmula logística (`z = -1.2 - 0.6·(nº productos − 2) − 0.015·(actividad − media) + 0.02·(edad − 45)`) decide si cada cliente tiene `churned = 1`. Cuantos menos productos, menos actividad y más edad, más probable es el abandono. Es una regla diseñada a propósito, para validar después los modelos.
- **`main()`** — interfaz de línea de comandos: `--customers`, `--seed`, `--out`. Escribe `customers.csv`, `accounts.csv` y `transactions.csv` en `projects/01-data-bi/data/`.

#### `src/build_warehouse.py` — carga, modela y exporta
- **`build(data_dir, db_path)`** — crea una conexión DuckDB, carga los CSV como tablas `raw_customers`, `raw_accounts` y `raw_transactions`, y luego ejecuta `sql/schema.sql`.
- **`run_kpis(con)`** — lee `sql/kpis.sql`, separa las consultas por el marcador `-- name:` y devuelve un diccionario `{nombre: filas}`.
- **Bloque `if __name__ == "__main__"`** — crea `data/bank.duckdb` y escribe `site/data/kpis.json`.

### 2.2 SQL (`sql/`)

#### `sql/schema.sql` — modelo en esquema estrella
| Tabla | Tipo | Contenido |
|---|---|---|
| `dim_customer` | Dimensión | Cliente: segmento, edad, **rango de edad** (`age_band`), ingreso, región, fecha de alta, `churned`. |
| `dim_account` | Dimensión | Cuenta: producto, cliente y saldo. |
| `dim_date` | Dimensión | Calendario diario 2024–2025 con año, mes, `year_month` y trimestre. |
| `fact_transactions` | Hecho | Una fila por transacción, enlazada a cuenta, cliente y fecha. |

#### `sql/kpis.sql` — indicadores con nombre
Cada bloque empieza con `-- name: …` y se exporta como una tabla en `kpis.json`:

| Nombre | Qué calcula |
|---|---|
| `churn_by_segment` | Tasa de churn por segmento. |
| `monthly_volume` | Nº de transacciones y volumen por mes. |
| `channel_mix` | Reparto de transacciones por canal (%). |
| `product_penetration` | Porcentaje de clientes que tienen cada producto. |
| `churn_by_product_count` | Tasa de churn según el número de productos. |
| `summary` | Totales: clientes, transacciones, volumen y churn global. |

> Para añadir un indicador: escribir un bloque nuevo en `kpis.sql`, volver a ejecutar `build_warehouse.py`, y añadir su tipo en `site/lib/kpis.ts`.

### 2.3 Tests (`tests/test_pipeline.py`)
| Test | Qué comprueba |
|---|---|
| `test_generation_is_deterministic` | Dos ejecuciones con la misma semilla dan los mismos clientes. |
| `test_pipeline_integrity` | Pipeline completo sobre datos pequeños: sin transacciones huérfanas, una fila por cliente y tablas de KPIs presentes. |
| `test_planted_signal_more_products_less_churn` | La señal plantada existe: churn mayor con 1 producto que con 4. |

### 2.4 Datos y dependencias
- `data/` — CSV y `bank.duckdb` generados. No se suben a git (salvo `.gitkeep`), así que los regenera el workflow de despliegue.
- `requirements.txt` — `duckdb`, `pandas`, `numpy`, `pytest`.

### 2.5 Cómo ejecutarlo
```bash
python -m venv .venv && . .venv/bin/activate
pip install -r projects/01-data-bi/requirements.txt
python projects/01-data-bi/src/generate_data.py
python projects/01-data-bi/src/build_warehouse.py   # también escribe site/data/kpis.json
pytest projects/01-data-bi -q
```

---

## 3. Sitio web (`site/`)

Next.js 16 con exportación estática (`output: "export"`), TypeScript, Tailwind CSS v4 y MDX.

### 3.1 Configuración
| Archivo | Qué hace |
|---|---|
| `next.config.ts` | Exportación estática, `trailingSlash`, `basePath` desde `PAGES_BASE_PATH` (para GitHub Pages), MDX con `remark-gfm` y `rehype-slug` (los `##` generan ids para el índice). |
| `package.json` | Scripts: `dev`, `build`, `start`, `lint`. Dependencias: Next 16.4.6, React 19.3.0, MDX. |
| `tsconfig.json` | Configuración de TypeScript y alias `@/`. |
| `eslint.config.mjs` | Reglas de lint. |
| `mdx-components.tsx` | Registra los componentes disponibles **sin importarlos** dentro de las páginas MDX: `Callout`, `Figure`, `Metric`, `MetricGrid`, `Pipeline`, `ChurnExplorer`. |
| `site/README.md` | Guía corta de la estructura del sitio. |
| `AGENTS.md` | Aviso para agentes: esta versión de Next.js tiene APIs distintas; consultar `node_modules/next/dist/docs/`. |

### 3.2 Rutas (`app/`)
| Ruta | Archivo | Qué muestra |
|---|---|---|
| `/` | `app/(root)/page.tsx` | Redirige a `/en/` o `/es/` según la elección guardada, el idioma del navegador o inglés. |
| `/{lang}/` | `app/[lang]/page.tsx` | Portada: `Hero`, `Disciplines`, proyectos destacados y `ContactCta`. |
| `/{lang}/projects/` | `app/[lang]/projects/page.tsx` | Catálogo con búsqueda y filtros por especialidad y tecnología. |
| `/{lang}/projects/{slug}/` | `app/[lang]/projects/[slug]/page.tsx` | Caso de estudio: carga `content/projects/{slug}/{lang}.mdx`, índice y siguiente proyecto. Solo acepta los slugs existentes (`dynamicParams = false`). |
| `/{lang}/about/`, `/insights/`, `/contact/` | `app/[lang]/…/page.tsx` | Páginas en borrador que usan `StubPage` ("Próximamente"). |
| `app/[lang]/layout.tsx` | Layout | Fuentes (IBM Plex Sans/Mono, Newsreader), metadatos, `Header`, `Footer`, animaciones y script de tema. Valida el idioma. |
| `app/(root)/layout.tsx` | Layout | Layout mínimo solo para la redirección de `/`. |
| `app/globals.css` | Estilos | Tokens de diseño (colores, tipografía) con variables CSS y modo claro/oscuro. |
| `app/sitemap.ts`, `app/robots.ts` | SEO | Generados de forma estática. |
| `app/favicon.ico` | Icono | Icono del sitio. |

### 3.3 Contenido de proyectos (`content/projects/`)
Cada carpeta es un proyecto. `lib/projects.ts` las descubre, valida y ordena automáticamente. No hace falta tocar código para añadir uno.

| Ruta | Qué contiene |
|---|---|
| `retail-bank-data-foundation/` | **Proyecto 01 (publicado).** `meta.json` (título, resumen, pregunta, especialidades, tecnologías, métricas, enlaces), `en.mdx` y `es.mdx` (el caso de estudio). |
| `churn-credit-risk-models/`, `customer-retention-analytics/`, `model-serving-aws/`, `monitoring-retraining/`, `banking-policy-assistant/` | Proyectos 03, 02, 04, 06 y 05. Fichas con `placeholder: true`: estructura sin resultados. |
| `_template/` | Plantilla para un proyecto nuevo. Su `README.md` explica los pasos. Las carpetas que empiezan por `_` se ignoran. |

### 3.4 Librerías (`lib/`)
| Archivo | Qué hace | Solo servidor o cliente |
|---|---|---|
| `site.ts` | Nombre, iniciales, URL, enlaces (LinkedIn, email y CV están en `null`, pendientes). `basePath`. | Ambos |
| `i18n.ts` | Idiomas `en` y `es`, `getDictionary()`, `href(locale, path)` para enlaces internos. | Ambos |
| `taxonomy.ts` | Tipos y taxonomía: especialidades (`bi`, `analytics`, `ml`, `ml-eng`, `ai`, `mlops`), estados, `ProjectMeta`, `TocItem`. | Cliente (seguro) |
| `projects.ts` | Lee `content/projects/*` con `node:fs`: `getProjects()`, `getProject()`, `getToc()` (índice a partir de los `##`), `allTech()`. | **Solo servidor** |
| `kpis.ts` | Tipo `Kpis` que describe `kpis.json`, la importación de `@/data/kpis.json` y `compact()` para formatear números. | Ambos |
| `seo.ts` | Enlaces `hreflang` (`alternates`). | Ambos |

> Regla: un componente cliente nunca debe importar `lib/projects.ts`, porque usa `node:fs` y la compilación falla. Debe importar desde `lib/taxonomy.ts`.

### 3.5 Textos de la interfaz (`dictionaries/`)
- `en.ts` — fuente de verdad de todos los textos de la interfaz (incluido el bloque `demo` del explorador de churn).
- `es.ts` — traducción, con tipos comprobados contra `en.ts`. Si falta una clave, `tsc` falla.

### 3.6 Componentes (`components/`)
| Carpeta | Archivo | Qué hace |
|---|---|---|
| `ui/` | `primitives.tsx` | Piezas base: `cx`, `Container`, `Kicker` (`§ 01`), `Tag`, `PlaceholderTag`, `StatusDot`, `ButtonLink`, `SectionHeader`. |
| `layout/` | `Header.tsx` | Cabecera con navegación. |
| `layout/` | `Footer.tsx` | Pie de página. |
| `layout/` | `LangSwitch.tsx` | Cambio de idioma EN/ES. |
| `layout/` | `ThemeToggle.tsx` | Cambio de tema claro/oscuro. |
| `layout/` | `theme-script.ts` | Script que aplica el tema antes de pintar, para evitar el parpadeo. |
| `layout/` | `RevealObserver.tsx` | Animaciones de aparición (`[data-reveal]`), desactivadas con `prefers-reduced-motion`. |
| `home/` | `Hero.tsx` | Cabecera de la portada. |
| `home/` | `Disciplines.tsx` | Las seis disciplinas del portafolio. |
| `home/` | `Readout.tsx` | Lectura de los KPIs del proyecto 01 en la portada. |
| `home/` | `ContactCta.tsx` | Llamada a contacto. |
| `projects/` | `ProjectCatalog.tsx` | Catálogo con búsqueda y filtros, sincronizado con la URL. |
| `projects/` | `ProjectCard.tsx` | Tarjeta de proyecto (catálogo y portada). |
| `projects/` | `ProjectGlyph.tsx` | Figura gráfica generada por proyecto. |
| `projects/` | `Toc.tsx` | Índice lateral del caso de estudio. |
| `mdx/` | `blocks.tsx` | Bloques para los casos de estudio: `Callout`, `MetricGrid`, `Metric`, `Figure`, `Pipeline`. |
| `mdx/` | `ChurnExplorer.tsx` | Explorador interactivo (cliente): compara churn por productos, por segmento y el reparto de canales, leyendo `kpis.json`. |
| `StubPage.tsx` | — | Página "Próximamente" para About, Insights y Contact. |

### 3.7 Datos del sitio
- `data/kpis.json` — generado por el pipeline del proyecto 01 y versionado en git. El workflow de despliegue lo regenera en cada publicación.

---

## 4. Flujo completo

1. **Generar datos:** `generate_data.py` escribe tres CSV con semilla fija.
2. **Modelar:** `build_warehouse.py` carga los CSV en DuckDB y ejecuta `schema.sql` (esquema estrella).
3. **Calcular indicadores:** `kpis.sql` se ejecuta y el resultado se guarda en `site/data/kpis.json`.
4. **Compilar el sitio:** `next build` lee `kpis.json` (en `lib/kpis.ts`) y los casos de estudio (`content/projects/*`, mediante `lib/projects.ts`).
5. **Publicar:** `pages.yml` despliega `site/out/` en GitHub Pages en cada push a la rama por defecto.
6. **Comprobar:** `ci.yml` ejecuta en cada push y pull request los tests de Python, el lint, los tipos y el build.

---

## 5. Cómo hacer cambios frecuentes

| Quiero… | Dónde |
|---|---|
| Cambiar cuántos clientes o qué proporciones hay | `generate_data.py` (`generate(n_customers, seed)`, `SEGMENTS`, `CHANNELS`) |
| Cambiar la fuerza de la señal de churn | Fórmula de `z` en `generate()` de `generate_data.py`. Recordar actualizar los tests si cambia el patrón. |
| Añadir un indicador | Nuevo bloque en `sql/kpis.sql` + tipo en `site/lib/kpis.ts` + uso en `ChurnExplorer.tsx` o `Readout.tsx` |
| Cambiar el modelo de datos | `sql/schema.sql` (y revisar `kpis.sql` y `test_pipeline.py`) |
| Cambiar el texto del caso de estudio 01 | `site/content/projects/retail-bank-data-foundation/{en,es}.mdx` y `meta.json` |
| Cambiar un texto de la interfaz | `site/dictionaries/en.ts` y su traducción en `es.ts` |
| Añadir un proyecto nuevo | Copiar `content/projects/_template/` a `content/projects/<slug>/` y editar `meta.json` + MDX |
| Cambiar colores o tipografía | `site/app/globals.css` (tokens) |
| Cambiar nombre, enlaces o datos de contacto | `site/lib/site.ts` |
| Añadir una página nueva | `site/app/[lang]/<nombre>/page.tsx` (y textos en los diccionarios) |
| Cambiar el despliegue | `.github/workflows/pages.yml` |

---

## 6. Pendiente (según CLAUDE.md)

- Datos reales: LinkedIn, email, CV, biografía, experiencia y habilidades. Se rellenan en `site/lib/site.ts` y en About y Contact. No se deben inventar.
- Proyecto 02: análisis de negocio en `projects/02-business-analytics/`.
- Proyecto 03: modelos de churn y riesgo de crédito con MLflow.
- Proyectos 04–06: serving en AWS, RAG con evaluaciones y monitorización.
- Insights, About y Contact: pasar de borrador a contenido real.
- Auditoría de accesibilidad y rendimiento, imágenes OG, favicon y branding.
