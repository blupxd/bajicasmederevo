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
  solid charcoal on every page (2026-12-21), the light horizontal logo (26/28/30px high); on the home page
  (`heroLogo`) the small logo waits until the hero's large one scrolls away. It slides away on scroll down and
  comes back on scroll up, a green reading-progress line under it; the Usluge panel is charcoal too; under 1024
  a charcoal sheet unrolls (clip-path) with numbered serif items coming in one by one.
- **The client's Instagram look (2026-12-21):** he asked for the site to feel like his Instagram offer posts:
  charcoal ground, serif capitals, second line in the logo green, a short green rule, thin green construction
  lines at the edges. So: every page opens on charcoal (`Hero`, the service hero, `PageHead` for usluge,
  reference, galerija) with `Lines` (thin green SVG lines that draw in on load) and the green rule
  (`animate-draw-x`); the rest of the page stays warm white. Still no eyebrow line over a headline, no veil on
  photographs, no row of figures in a hero (the user's own rule, see memory).
- **Colours:** every colour is a token in `tailwind.config.ts` (the theme replaces Tailwind's palette).
  Never write a hex value in a component. From the logo (`app/Bajica_logo_07.pdf`): green `#8FBA2E`,
  charcoal `#292B2C`, grey `#444648`.
  - `green-500` primary buttons (charcoal label), marks, nav lines; `green-550` button hover;
    `green-700` links on light. The deep green (`green-800/900`) is gone: the client found it ugly (2026-12-21);
    the #o-nama band is the logo grey `charcoal-600`.
  - Ground `stone-50` warm white; surface `stone-100`; heroes, bar and footer `charcoal`; #o-nama `charcoal-600`.
  - Split: roughly 60% warm white, 30% charcoal and grey, 10% green. No green gradients, neon or green shadows.
- **CSS:** `app/globals.css` holds the layout variables (`--nav`, `--gut`, `--gutter`, type sizes) and a
  few `@layer components` classes (`.wrap`, `.grid-12`, `.section`, `.section-head`, `.label`, `.btn`,
  `.btn-primary`, `.btn-text`, `.link`). Everything else is utilities in the components.
- **Type:** h1 and h2 in Noto Serif Display 600 (`font-serif`, `--font-serif`: the serif of his Instagram posts),
  hero and page-head h1 in capitals; h3 and everything else in Schibsted Grotesk (`--font-schibsted`). Sized for
  older readers: body 17px, small 15px, label 14px, lead 19/21px. No uppercase tracked labels.
- **Logo:** `public/assets/logo.svg` (stacked), `logo-horizontal.svg` / `logo-horizontal-light.svg`
  (nav and footer), `app/icon.svg` (the mark). All converted from the PDF; transparent, no white background.
- **Layout:** one `.wrap` (1280px, 80/48/24px gutters). Splits: text on 5 columns, photo on columns 7-12.
  On phones photos keep fixed ratios (4:3), never stretched.
- **Heroes** (redone on 2026-12-15 twice, then on 2026-12-21 in the client's Instagram look):
  - Home (`components/Hero.tsx`): on charcoal, the stacked light logo large (`logo-light.svg`), the slogan in
    serif capitals on two lines (the second green, set to the right edge from 1024), the green rule, then the
    fortress tower on columns 1-7 and, on 8-12, the old site's paragraph, the two actions and a smaller photograph
    (an epoxy floor going down). Under 1024: logo, slogan, words, actions, then the tower alone.
  - Service pages: path line, the name in serif capitals, the service's `short` in small green type under it
    (the client asked for "industrijski i dekorativni epoksidni i mikrocementni podovi" under the floors' name),
    the rule, the opening line beside the two actions, then one wide photograph.
  - `components/HeroPhoto.tsx` (client) is the frame: a charcoal cover lifts off on load (`animate-curtain` /
    `animate-settle`), a charcoal notch in the lower left names the job; with `more` (the floors' `heroMore`)
    it turns through several photographs every 6 s. The wide frame (about 2.6:1 from 1024) takes only landscape
    photographs of 3000px+: an upright one shows a strip of floor, a 750px catalogue picture comes out blurred
    (the client saw both on the floors' page, 2026-12-24; its hero now turns 08, 07, 06). `components/Rotator.tsx` does the same for a card
    (`cardMore`): the client asked for the floors' card and big photograph to rotate.
- **Photos:** all WebP in `public/gallery` (converted from the JPGs in git history; long edge ≤ 3200px).
  Outside the gallery: `public/assets/hero-kula-9.webp` (the gallery's Kula 9 "SAJT 3" cut above the site fence).
  The floors are one folder (`EP` in constants: `Epoksidni i mikrocementni podovi/Epoksidni i mikrocementni
  podovi`), 22 photographs mixed as the client asked: his training photos, the "Izrada Epoxy poda" job, the seven
  from his 2026-12-21 zip less the two now under "Brušenje betona" (grinding in a new hall, the finished hall floor `12-zavrsen-epoxy-pod-hala`, an
  electrical room), and the six catalogue pictures he sent (`*-pod-salon`, `-proizvodna-hala`, `-hol`, `-garderoba`, `-hangar`,
  `-terasa`), no captions on them. Rights to those six are still his to confirm. Metech moved to the industry
  folder ("Metech - epoxy sanacija poda"). Never write "sa naših gradilišta" (the epoxy photos are from a
  training, not a site): the gallery section is just "Fotografije".
  Paths have spaces and Serbian letters: `Photo`/`encodeSrc` percent-encode them, or next/image 400s.
  No Vercel Image Optimization (the account's usage ran out, 2026-12-24): `scripts/resize-images.mjs` runs before
  `dev` and `build` and makes copies 400/800/1200/1800px wide in `public/img/<width>/` (gitignored, made on Vercel at
  build time); `lib/image-loader.ts` is next/image's custom loader and picks the copy (the original above 1800, the
  SVGs as they are). `deviceSizes`/`imageSizes` in `next.config.mjs` match those widths. `quality` props do nothing now.
- **Copy:** plain, category first, buttons are verb + object. Main action → `#kontakt`, worded three ways so no anchor text repeats on a page: "Pošaljite upit" (bar), "Zakažite obilazak" (heroes), "Zatražite ponudu" (the CTA band, the footer close). Footer links are worded apart from the nav's (`footerName`).
  Real contacts from the client: 069/164-2093, 063/24-34-62, info@bajica.rs, Smederevo.

## Structure

- `constants/index.ts`: home copy (hero, about with the three figures, steps, FAQ), photo assignments, contacts
  (`phones`: 069/164-2093 first, then 063/24-34-62; info@bajica.rs), `siteUrl` (https://www.bajica.rs, assumed
  from the old site), `galleryGroups` (the order of the gallery: restoration, construction, floors).
- `constants/services.ts`: the three services in the client's order (restoration first) and words: Opis usluge,
  Šta obuhvata, Oblasti primene, meta title/description, FAQ, photographs, gallery folder. Also `servicesHub`
  (the general text of /usluge). Slugs: `restauracija-kulturnog-nasledja`, `gradjevinski-radovi`,
  `epoksidni-i-mikrocementni-podovi`; the four older slugs redirect (`next.config.mjs`). The construction service's
  title is "Građevinski radovi za industrijske, poslovne i stambene prostore" (the client added "stambene",
  2026-12-24; `name` stays "Građevinski radovi" for the path line and the contact heading); the nav shows `title`, with
  `short` under it, and `navPhoto` (the kneeling man in the Bajica vest, Smurfit Westrock 05) in place of `cardPhoto`.
  The gallery folder on disk keeps its old name (paths).
- `constants/references.ts`: the client's reference list (73 names, his order, only spelling fixed), plus the
  gallery's project titles and order (`projectTitle`, `projectRank`).
- `app/page.tsx`, in the client's order (2026-12-21): Navbar, Hero, About (grey band, the old site's text and
  figures: "1980-ih godina", "1000+", "Cela Srbija"), ServicesTeaser (three folders, no lead line), WorkStrip (the
  old site's moving row of photographs, `strip` in constants, real jobs only, with a pause button), Steps,
  CtaBand, HomeFaq, Kontakt, Footer. No references on the home page. The middle sections live in
  `components/HomeSections.tsx`; the folder cards in `components/ServiceCards.tsx` (on a phone
  each folder is one compact row, a small photograph beside the words, so the three fit one screen).
- `app/usluge/page.tsx` (general text; "Šta radimo": every `scope` line of the three services, under each
  service's name, which the client wants on the page for search; three folders) and `app/usluge/[slug]/page.tsx` (static, one
  per service, laid out like imperium-clean's): hero, O usluzi, Šta obuhvata, Oblasti primene,
  Fotografije (WorkGallery; a group of one folder shows no folder name), CtaBand, Česta pitanja, Ostale usluge, Kontakt. JSON-LD: Service,
  BreadcrumbList, FAQPage. Every page sets its own title, description and canonical.
- `app/reference/page.tsx`: the client's list, numbered, in columns (no projects, no links).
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

## Status (2026-12-21)

Done on 2026-12-21, from the client's notes: his reference list; no "Izaberite uslugu" line; no references on the
home page; figures "1980-ih godina" and "1000+" (also "od 1980-ih godina" in the texts); no "sa naših
gradilišta" anywhere; "Dekorativni epoxy pod" without "mermerni efekat"; the floors' "Primeri primene sistema"
removed and its six pictures mixed into the gallery without names; Metech under industry; the names
"Restauracija kulturnog nasleđa" and "Epoksidni i mikrocementni podovi" with the small line under it; the floors'
card and hero rotate; home order hero, O nama, services; the deep green replaced by the logo grey; the Instagram
look (charcoal heads, serif capitals, green lines and rule, charcoal bar); the old site's moving photo row.
`tsc`, `next lint` and `npm run build` pass; checked by eye at 360, 390, 768, 1024, 1440 and 1920 (no sideways
scroll), the services panel and the phone sheet in headless Edge.

2026-12-22: the client's two new zips (from `app/`, see .gitignore) went into the gallery: seven photographs into
the floors folder (renumbered 01-24, mixed), nine into new industry folders. 2026-12-24, the client's names: "Smurfit
Westrock - radovi na sanaciji kotla", "Poslovni objekat - sanacija korozije i farbanje fasade (sendvič panela)",
and "Brušenje betona" (two photographs moved out of the floors folder, so its numbers skip 15 and 20);
"Zidarski radovi - kameni i blok zidovi" is still named by what it shows. "Elite Crete Systems" is removed from
the floors' text at his request.

Open: the three steps have no pictures yet (slots `steps[].photo`, `public/assets/koraci/`;
Higgsfield is not to be used); rights to the six catalogue floor pictures; the domain (www or not). The client
asked about a "Zatražite procenu radova" form with photo upload: not built, waiting for the user's decision.

Deploys: the repo is wired to three Vercel projects. `bajicanew` (the new site) builds the `test` branch fine;
the two old ones (`bajicasmederevo`, `bajicasmederevo-jv91`, the old site's production from `main`) have failed
within seconds of every push since 2026-11-07, which is what puts the red mark on GitHub. Probable cause, not
confirmed (their logs need the user's Vercel login): they date from 2024 and sit on a Node.js version Vercel no
longer offers (26.x, 24.x and 22.x are available). `"engines": { "node": "26.x" }` in `package.json` overrides
the project setting; added locally on 2026-12-15, not committed (the user commits and pushes himself).
Do not touch `main`: work stays on `test`.
