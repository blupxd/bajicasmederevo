# Bajica Smederevo: website

Next.js 14 (App Router), TypeScript. Site for a family construction firm from Smederevo (since 1980): heritage
restoration, construction work for industrial and business premises, epoxy and microcement floors.
Copy is in Serbian (Latin script). The client liked the old site's structure (bajica.rs, git 81f4a49) and the
structure of imperium-clean.rs: this site keeps that structure in the new look, with his texts as he wrote them.
The audience includes older people: plain words, large type, underlined links, phones on every page.

## Design system (keep it)

- **Plain Next.js + Tailwind 3** (user's call, 2026-11-07). No copied kit, no `public/*.js`, no
  `<link>`/`<script>` tags: behaviour is React state, styling is Tailwind classes. The old
  design-taste-frontend kit (`public/kit`) was removed; its one-section-per-screen rule is dropped
  (the user found it left too much empty space): sections are content height (`.section`, 64/80/96px).
- **Client rules:** no rounded corners (`borderRadius` only `none`), no shadows, no backdrop blur,
  no Tailwind palette colours, no AI-looking defaults. Navbar: a slim bar (`--nav` 64px, 56 on phones), sharp,
  solid warm white, a small logo (26/28/30px high: the user found the larger one too big); it slides away on
  scroll down and comes back on scroll up, a green reading-progress line under it; under 1024 a charcoal
  sheet unrolls (clip-path) with numbered items coming in one by one.
- **Colours:** every colour is a token in `tailwind.config.ts` (the theme replaces Tailwind's palette).
  Never write a hex value in a component. From the logo (`app/Bajica_logo_07.pdf`): green `#8FBA2E`,
  charcoal `#292B2C`, grey `#444648`.
  - `green-500` primary buttons (charcoal label), marks, nav lines; `green-550` button hover;
    `green-700` links on light; `green-900` the one deep-green band (#o-nama).
  - Ground `stone-50` warm white; surface `stone-100`; footer `charcoal`.
  - Split: about 65–70% warm white, 20–25% charcoal, 10% green. No green gradients, neon or green shadows.
- **CSS:** `app/globals.css` holds the layout variables (`--nav`, `--gut`, `--gutter`, type sizes) and a
  few `@layer components` classes (`.wrap`, `.grid-12`, `.section`, `.section-head`, `.label`, `.btn`,
  `.btn-primary`, `.btn-text`, `.link`). Everything else is utilities in the components.
- **Type:** Schibsted Grotesk (next/font, `--font-schibsted`), headlines weight 400, tight tracking. Sized for
  older readers: body 17px, small 15px, label 14px, lead 19/21px. No uppercase tracked labels.
- **Logo:** `public/assets/logo.svg` (stacked), `logo-horizontal.svg` / `logo-horizontal-light.svg`
  (nav and footer), `app/icon.svg` (the mark). All converted from the PDF; transparent, no white background.
- **Layout:** one `.wrap` (1280px, 80/48/24px gutters). Splits: text on 5 columns, photo on columns 7-12.
  On phones photos keep fixed ratios (4:3), never stretched.
- **Heroes** (redone twice on 2026-12-15: the user found the veiled full-bleed photo with an eyebrow line and a
  row of figures AI-looking, then asked for something more modern than a plain words-left/photo-right split).
  Charcoal words on the warm white ground, photographs in their own colours: no veil, no eyebrow, no figures.
  - Home (`components/Hero.tsx`): the client's slogan is the picture, two large lines across the wrap, the first
    from the left edge, the second out to the right one (from 1024; stacked on the left below). Under them the
    fortress tower on columns 1-7 and, on 8-12, the old site's paragraph, the two actions and a second, smaller
    photograph (a new epoxy floor going down): history under the first line, the future under the second.
    The row is as tall as its right column, so the hero runs a little past the fold. Under 1024: slogan, words,
    actions, then the tower alone.
  - Service pages: path line, the name large (`text-balance`), the opening line beside the two actions, then
    one wide photograph of the work.
  - `components/HeroPhoto.tsx` is the frame for all of them: on load a warm-white cover lifts off the picture
    (`animate-curtain` / `animate-settle`, CSS only, off under reduced motion) and a warm-white notch in the
    lower left names the job (`Caption`: name, work, optional link; `heroCaption` on each service). The 404
    uses the same notch.
- **Photos:** all WebP in `public/gallery` (converted from the JPGs in git history; long edge ≤ 3200px).
  Outside the gallery: `public/assets/hero-kula-9.webp` (the gallery's Kula 9 "SAJT 3" cut above the site fence)
  and `public/assets/primena/` (six catalogue-looking pictures the client sent, shown only as "Primeri primene
  sistema" on the floors page, never as our own work: rights to be confirmed).
  Paths have spaces and Serbian letters: `Photo`/`encodeSrc` percent-encode them, or next/image 400s.
  Big frames use `quality={85}` and the 3000px+ originals; `sharp` is a dependency for next/image.
- **Copy:** plain, category first, buttons are verb + object. Main action → `#kontakt`, worded three ways so no anchor text repeats on a page: "Pošaljite upit" (bar), "Zakažite obilazak" (heroes), "Zatražite ponudu" (the CTA band, the footer close). Footer links are worded apart from the nav's (`footerName`).
  Real contacts from the client: 069/164-2093, 063/24-34-62, info@bajica.rs, Smederevo.

## Structure

- `constants/index.ts`: home copy (hero, about with the three figures, steps, FAQ), photo assignments, contacts
  (`phones`: 069/164-2093 first, then 063/24-34-62; info@bajica.rs), `siteUrl` (https://www.bajica.rs, assumed
  from the old site), `galleryGroups` (the order of the gallery: restoration, construction, floors).
- `constants/services.ts`: the three services in the client's order (restoration first) and words: Opis usluge,
  Šta obuhvata, Oblasti primene, meta title/description, FAQ, photographs, gallery folder. Also `servicesHub`
  (the general text of /usluge). Slugs: `restauracija-kulturnog-nasledja`, `gradjevinski-radovi`,
  `epoksidni-i-mikrocementni-podovi`; the four older slugs redirect (`next.config.mjs`).
- `constants/references.ts`: the reference list (so far only what the gallery folders name), project titles and order.
- `app/page.tsx`: Navbar, Hero, ServicesTeaser (three folders, no service copy on the home page), About (green
  band, the old site's text and figures), ReferencesTeaser, Steps, CtaBand, HomeFaq, Kontakt, Footer. The middle
  sections live in `components/HomeSections.tsx`; the folder cards in `components/ServiceCards.tsx` (on a phone
  each folder is one compact row, a small photograph beside the words, so the three fit one screen).
- `app/usluge/page.tsx` (general text, list of work, three folders) and `app/usluge/[slug]/page.tsx` (static, one
  per service, laid out like imperium-clean's): hero, O usluzi, Šta obuhvata, Oblasti primene, Fotografije sa
  naših gradilišta (WorkGallery), CtaBand, Česta pitanja, Ostale usluge, Kontakt. JSON-LD: Service,
  BreadcrumbList, FAQPage. Every page sets its own title, description and canonical.
- `app/reference/page.tsx`: the whole reference list, each row linked to its service and its photographs.
- `app/layout.tsx`: title template, Open Graph, GeneralContractor JSON-LD, the floating CallButton.
  `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.png` (the share card in the new brand).
- `app/galerija/page.tsx` + `components/Galerija.tsx`: archive read from `public/gallery/<kind>/<project>/`
  (`lib/gallery.ts`, which also reads each photograph's size); `components/PhotoGrid.tsx` lays the photographs
  out uncropped; the viewer is `components/Viewer.tsx`, shared with WorkGallery.
- `app/not-found.tsx`: the 404 ("Ovde još nismo gradili").
- No contact form (the user removed it): Kontakt (`#kontakt`) is two phone rows and the e-mail.
- Navbar: Usluge (a panel: the three services as a list in large type, and beside it one photograph that changes
  with the row under the pointer or focus), Galerija, Reference, O nama, Kontakt; a labelled "Meni" button under
  1024, with "Početna" first in the sheet.
- Motion: Framer Motion. `components/Reveal.tsx`: `RevealText` (a heading's words rise from a mask, on load in the
  heroes, on first view elsewhere) and `Reveal` (a block fades up). `AnimatePresence` mounts the phone menu sheet,
  the call button's card and the photo viewer. `MotionRoot` (MotionConfig reducedMotion="user") wraps the site.
- SEO: titles ≤ ~60 characters, descriptions ≤ ~135 (Seobility's 1000px), `<html lang="sr">`, `app/apple-icon.png`,
  share links in the footer (`components/Share.tsx`), card links are the heading only (`.card-link` covers the
  card), `social` in constants holds Bajica's Instagram (no Facebook page yet).
- Icons: Phosphor only (`@phosphor-icons/react/dist/ssr`), never hand-drawn SVG. `components/Arrow.tsx` wraps ArrowRight.

## Status (2026-12-15)

Done: the old site's structure in the new look, per the client's notes: three services (restoration first), the
epoxy and microcement folder with his new photographs, /usluge with the general text, /reference, the home page
without service copy or selected projects, the old site's "O nama" text and figures in the green band, his FAQ,
step 3 worded "uredan", larger type, the share image, the new heroes (home and services), the slimmer bar with
the new services panel, compact service rows on phones. `tsc`, `next lint` and `npm run build` pass.
Checked by eye at 1440 and 390 on every page; the home hero also at 1920, 1366, 1280, 1024, 768 and 360 (two
lines, no sideways scroll); the bar's panel, the phone sheet and scroll hide/show driven in headless Edge
(puppeteer-core, Chrome is not installed). The client's zips (`wetransfer_*.zip`) are in `.gitignore`.

Open: the three steps have no pictures yet (the client wants AI or Pinterest pictures; Higgsfield is not to be
used; the slots are `steps[].photo` and `public/assets/koraci/`); the full reference list from the client; rights
to the six `primena` pictures; the "Elite Crete Systems" mention (only in his newer text); the domain (www or
not); the figure "100+". The client asked about a "Zatražite procenu radova" form with photo upload: not built,
waiting for the user's decision.

Deploys: the repo is wired to three Vercel projects. `bajicanew` (the new site) builds the `test` branch fine;
the two old ones (`bajicasmederevo`, `bajicasmederevo-jv91`, the old site's production from `main`) have failed
within seconds of every push since 2026-11-07, which is what puts the red mark on GitHub. Probable cause, not
confirmed (their logs need the user's Vercel login): they date from 2024 and sit on a Node.js version Vercel no
longer offers (26.x, 24.x and 22.x are available). `"engines": { "node": "26.x" }` in `package.json` overrides
the project setting; added locally on 2026-12-15, not committed (the user commits and pushes himself).
Do not touch `main`: work stays on `test`.
