# Astro Starter Kit: Minimal

```sh
pnpm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `pnpm install`             | Installs dependencies                            |
| `pnpm dev`             | Starts local dev server at `localhost:4321`      |
| `pnpm build`           | Build your production site to `./dist/`          |
| `pnpm preview`         | Preview your build locally, before deploying     |
| `pnpm astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `pnpm astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

// Trigger deploy:

## Blog (guías hipotecarias)

Blog bilingüe con **todos los artículos publicados**. Sólo se enlaza desde el footer;
no aparece en el header a propósito.

### Cómo funciona

- **Contenido**: `src/content/blog/{en,es}/<slug>.md`. Cada artículo existe dos veces con
  el mismo slug. El esquema está en `src/content.config.ts`.
- **El archivo `en/` es la fuente de verdad del calendario**. Si las dos versiones traen
  `publishDate` distinta, manda la inglesa, para que un artículo nunca salga en un idioma
  antes que en el otro.
- **Publicación sin cron ni deploy**: `/blog` y `/blog/[slug]` son SSR (`prerender = false`)
  y `src/lib/blog.ts` filtra por fecha en cada request. Un artículo con fecha futura
  simplemente no existe todavía para el visitante.
- **Un slug programado redirige 302 a `/blog`** (no filtra el calendario ni deja un 404
  que Google recuerde). Un slug inexistente devuelve un 404 real renderizado en la misma
  ruta: no se puede hacer `Astro.rewrite('/404')` desde SSR a una página prerenderizada.
- **Sello "Nuevo"** durante 21 días (`NEW_BADGE_DAYS`).
- **Idioma**: el blog se renderiza en SSR ya en el idioma resuelto (`?lang=` → cookie → `en`),
  a diferencia del resto del sitio, que traduce en el cliente con `data-i18n`. Es contenido
  largo y queremos que Google indexe cada versión.

### Fechas de publicación

| Slug | Publicación |
|------|-------------|
| `refinance-break-even` | 2026-03-30 |
| `rate-locks-and-buydowns` | 2026-04-13 |
| `documents-you-need` | 2026-05-04 |
| `home-buying-timeline` | 2026-05-18 |
| `mortgage-insurance-explained` | 2026-06-08 |
| `prequalification-vs-preapproval` | 2026-06-29 |
| `closing-costs-explained` | 2026-07-13 |
| `how-much-house-can-i-afford` | 2026-07-27 |
| `down-payment-myths` | 2026-08-17 |
| `loan-types-compared` | 2026-09-07 |
| `credit-score-and-your-rate` | 2026-09-28 |
| `inside-your-monthly-payment` | 2026-10-19 |
| `fixed-vs-adjustable-rate` | 2026-10-26 |
| `student-loans-and-buying-a-home` | 2026-10-28 |
| `low-appraisal` | 2026-10-30 |
| `heloc-vs-cash-out-refinance` | 2026-11-02 |
| `buying-after-bankruptcy-or-foreclosure` | 2026-11-03 |
| `buying-a-condo` | 2026-11-04 |
| `15-vs-30-year-mortgage` | 2026-11-04 |
| `assumable-mortgages` | 2026-11-05 |
| `renovation-loans` | 2026-11-06 |
| `buying-with-a-co-borrower` | 2026-11-06 |
| `closing-wire-fraud` | 2026-11-09 |
| `second-home-vs-investment-property` | 2026-11-09 |
| `homeowners-and-flood-insurance` | 2026-11-10 |
| `gift-funds-for-down-payment` | 2026-11-10 |
| `va-loans-explained` | 2026-11-12 |
| `loan-limits-and-jumbo-loans` | 2026-11-12 |
| `behind-on-mortgage-payments` | 2026-11-12 |
| `down-payment-assistance-programs` | 2026-11-12 |
| `usda-loans-explained` | 2026-11-18 |
| `buying-new-construction` | 2026-11-18 |
| `mortgage-servicing-transfer` | 2026-11-18 |
| `utah-property-taxes` | 2026-11-18 |
| `inheriting-a-home-with-a-mortgage` | 2026-11-19 |
| `mortgage-interest-deduction` | 2026-11-19 |
| `reverse-mortgages-explained` | 2026-11-19 |
| `divorce-and-your-mortgage` | 2026-11-19 |
| `home-inspection` | 2026-11-20 |
| `buying-before-selling` | 2026-11-20 |
| `manufactured-home-loans` | 2026-11-20 |
| `non-citizen-home-loans` | 2026-11-20 |
| `retirement-savings-for-down-payment` | 2026-11-23 |
| `changing-jobs-and-your-mortgage` | 2026-11-23 |
| `retirement-income-and-your-mortgage` | 2026-11-23 |
| `buying-a-home-with-solar-panels` | 2026-11-23 |
| `mortgage-application-denied` | 2026-11-24 |
| `second-job-and-part-time-income` | 2026-11-24 |
| `buying-a-home-on-parental-or-medical-leave` | 2026-11-24 |
| `paying-off-your-mortgage` | 2026-11-24 |
| `fha-loans-explained` | 2026-11-25 |
| `earnest-money-deposit` | 2026-11-25 |
| `self-employed-mortgage` | 2026-11-25 |
| `buying-a-multi-unit-home` | 2026-11-25 |
| `title-insurance-explained` | 2026-11-26 |
| `apr-vs-interest-rate` | 2026-11-26 |
| `comparing-loan-estimates` | 2026-11-27 |
| `homebuyer-education-and-housing-counseling` | 2026-11-27 |
| `checking-your-loan-officer` | 2026-11-30 |
| `delayed-financing-after-cash-purchase` | 2026-11-30 |
| `va-streamline-refinance-irrrl` | 2026-12-01 |
| `buying-a-home-without-a-credit-score` | 2026-12-01 |
| `collections-and-charge-offs` | 2026-12-02 |
| `buying-a-home-with-an-adu` | 2026-12-02 |
| `buying-a-flipped-house` | 2026-12-03 |
| `section-8-homeownership-vouchers` | 2026-12-03 |
| `mortgage-reserves` | 2026-12-04 |
| `appraisal-waivers` | 2026-12-04 |
| `mortgage-recasting` | 2026-12-07 |
| `buying-from-a-family-member` | 2026-12-07 |
| `escrow-shortage-and-surplus` | 2026-12-08 |
| `closing-disclosure-three-day-rule` | 2026-12-08 |
| `homeready-vs-home-possible` | 2026-12-14 |
| `hud-homes-and-good-neighbor-next-door` | 2026-12-14 |
| `energy-efficient-mortgages` | 2026-12-15 |
| `section-184-native-american-home-loans` | 2026-12-15 |
| `fha-203h-disaster-victims` | 2026-12-16 |
| `power-of-attorney-at-closing` | 2026-12-16 |
| `qualified-mortgage-and-ability-to-repay` | 2026-12-15 |
| `mortgage-credit-certificate` | 2026-12-15 |
| `piggyback-second-mortgage` | 2026-12-16 |
| `underwriting-conditions-before-closing` | 2026-12-16 |
| `owner-occupancy-requirement` | 2026-12-17 |
| `child-support-alimony-and-your-mortgage` | 2026-12-17 |
| `rate-shopping-and-credit-inquiries` | 2026-12-18 |
| `living-trusts-and-your-mortgage` | 2026-12-18 |
| `credit-report-errors-before-a-mortgage` | 2026-12-22 |
| `lender-credits-and-no-closing-cost-loans` | 2026-12-22 |
| `rental-income-to-qualify` | 2026-12-22 |
| `construction-to-permanent-loans` | 2026-12-22 |
| `seller-concessions-explained` | 2026-12-23 |
| `fha-streamline-refinance` | 2026-12-23 |
| `right-of-rescission-refinance` | 2026-12-24 |
| `buying-a-home-with-well-and-septic` | 2026-12-24 |

Todas las fechas usan `T13:00:00Z` (7am hora de Utah). Para mover un artículo basta con
cambiar `publishDate` en el archivo `en/` — no hace falta redeploy si ya está en producción.

### Regla editorial

Ningún artículo se publica sin `sources` verificables en el frontmatter; el esquema lo
exige. Se citan sólo fuentes primarias: CFPB, HUD, VA.gov, FHFA, IRS, Fannie Mae Selling
Guide, USDA Rural Development, Freddie Mac PMMS, Reserva Federal, Tax Foundation.

### Gráficos

Los gráficos viven dentro del Markdown como HTML/SVG crudo y usan las clases `bl-*` de
`src/styles/blog.css` — **CSS plano, no Tailwind**: una clase que sólo aparece en un `.md`
podría no ser generada por el escáner de Tailwind. Bloques disponibles: `bl-fig`, `bl-bars`,
`bl-stack` + `bl-legend`, `bl-steps`, `bl-stats`, `bl-table`, `bl-checks`, `bl-callout`,
`bl-versus`, `bl-svg`.

> Importante al editar: **no dejes líneas en blanco dentro de un bloque HTML del Markdown**.
> En CommonMark un bloque HTML termina en la primera línea vacía y el resto se parsea como
> Markdown, lo que rompe la figura.

### SEO

- `src/pages/sitemap-blog.xml.ts` genera el sitemap del blog aparte (el de `@astrojs/sitemap`
  sólo enumera páginas prerenderizadas). `public/robots.txt` lo referencia con una segunda
  línea `Sitemap:`.
- Cada artículo emite JSON-LD `BlogPosting` (con `author`, `citation` y `isPartOf`) y
  `BreadcrumbList`; el índice emite `Blog`.
- `hreflang` en-US / es-US / x-default vía el prop `hreflangPath` del Layout.

### Tasas reales dentro de los artículos

Cinco guías construyen sus gráficas sobre una tasa concreta. Esas cuentas son **fijas a
propósito**: si la tasa se moviera, los números de las gráficas y los del texto dejarían
de cuadrar entre sí. Para que el artículo no se desfase de la realidad, el frontmatter
declara el ejemplo:

```yaml
rateExample:
  rate: 6.5          # la tasa que usan las gráficas
  loanAmount: 388000
  termYears: 30
  series: "30-year-fixed"
```

`src/components/blog/RateContext.astro` pinta entonces una franja arriba del artículo que
compara esa tasa con la **tasa real del día** y recalcula el pago del mismo préstamo con
ella. El dato sale de `src/data/rates-data.json`, que el cron diario de GitHub Actions
regenera desde FRED (índices OBMMI de ICE/Optimal Blue): **no hay que actualizar nada a
mano**. Si el JSON falla o cambia de forma, la franja simplemente no se pinta — es
contexto, nunca debe tumbar un artículo.

Al añadir una guía con tasas, agrega el bloque `rateExample`; sin él la franja no aparece.

### Divulgaciones legales

`src/components/blog/BlogLegal.astro` va en `/blog` y en cada artículo. Es aparte de
`ImportantLegal.astro` (el del resto del sitio) porque el blog publica cifras — pagos de
ejemplo, tasas del día, límites de programa — y eso exige aclaraciones que una página
comercial no necesita: que los ejemplos no son cotizaciones, que las tasas son promedios
nacionales sin puntos ni cuotas (o sea, no son una APR), y que los límites citados eran
correctos en la fecha de publicación de esa guía.

El texto vive en `src/lib/blog-ui.ts` bajo `legal`, en los dos idiomas. Usa `<details>`
nativo: sin JavaScript, accesible, y el contenido sigue en el HTML aunque esté colapsado.

**Las fechas se calculan en el build.** El aviso de copyright del footer se había quedado
en 2025 y el de `ImportantLegal` en «Last updated: December 2024»; ahora ambos toman el
año del sistema y las cadenas traducidas ya no llevan la fecha adentro.
