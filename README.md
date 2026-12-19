# wiktoria.mahawir.pl — mgr Wiktoria Waszkiewicz, psycholog dziecięcy

Strona wizytówka psychologa dziecięcego w Słubicach (Astro 7, statycznie, Vercel).

## Komendy

```bash
bun install
bun run dev       # http://localhost:4321
bun run build     # dist/
bun run preview   # podgląd dist
```

## Gdzie co jest

- `src/content/strona.json` — cała treść strony głównej (hero, sygnały, o mnie, doświadczenie, przebieg, miejsca, FAQ, kontakt) + SEO
- `src/content/blog/*.md` — wpisy bloga (frontmatter: `title`, `slug`, `description`, `pubDate`, `tags`, `draft`)
- `src/pages/` — `index.astro`, `blog/index.astro`, `blog/[slug].astro`, `polityka-prywatnosci.astro`, `404.astro`, `rss.xml.ts`
- `src/styles/global.css` — tokeny i wszystkie komponenty (jeden arkusz, bez frameworka)
- `src/lib/schema.ts` — JSON-LD (Person, MedicalBusiness, FAQPage, BlogPosting, BreadcrumbList)
- `public/admin/` — panel Sveltia CMS (`config.yml` opisuje pola)
- `public/images/` — zdjęcie profilowe (240/480 px), `og-image.png`, ikony
- `scripts/build-images.mjs` — generator zdjęć/OG (jednorazowo; źródło: zdjęcie z LinkedIn 200×200)

## Edycja treści (CMS)

Panel: `https://wiktoria.mahawir.pl/admin/`

1. Kliknij **„Zaloguj się za pomocą tokenu dostępu”**.
2. Wygeneruj fine-grained PAT dla repo `Methedrone/wiktoria-strona` z uprawnieniem **Contents: Read and write**.
3. Wklej token — zapisuje się w `localStorage` przeglądarki.
4. Każdy zapis = commit do `main` → Vercel automatycznie przebudowuje stronę.

Docelowo można zamiast tokena podpiąć OAuth (Sveltia CMS Authenticator na CF Workers) — wtedy w `config.yml` dodaje się `base_url` i zmienia sposób logowania. Konto edytujące musi mieć dostęp do repo GitHub.

## Deploy

- Vercel: projekt `wiktoria` (framework Astro, build `astro build`, output `dist`), domena `wiktoria.mahawir.pl`
- Auto-deploy z `main` (GitHub integration)
- Brak zmiennych środowiskowych i funkcji serverless — strona jest w pełni statyczna

## SEO / indeksacja

- Po pierwszym deployu: Search Console → dodaj właściwość `wiktoria.mahawir.pl`, wyślij `sitemap-index.xml`
- Profil Google Business („Psycholog dziecięcy, Słubice”) — NAP musi się zgadzać: Plac Bohaterów 15, 535 426 017
- `robots.txt` blokuje `/admin/`; panel ma `noindex`
- `llms.txt` — skrót faktów dla wyszukiwarek AI

## Uwagi

- Zdjęcie profilowe pochodzi z LinkedIn (200×200) — warto podmienić na oryginał i wygenerować ponownie wersje 240/480 (`scripts/build-images.mjs`).
- Nie ma formularza kontaktowego ani analityki (świadomie — brak cookies, prosty RODO).
- `bun run check` (`astro check`) nie działa w tym środowisku (błąd WASM `@astrojs/astro2tsx`), build przechodzi.
