import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Phone } from "@phosphor-icons/react/dist/ssr";
import Arrow from "@/components/Arrow";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Kontakt from "@/components/Kontakt";
import Navbar from "@/components/Navbar";
import HeroPhoto from "@/components/HeroPhoto";
import Photo from "@/components/Photo";
import ServiceCards from "@/components/ServiceCards";
import WorkGallery from "@/components/WorkGallery";
import { heroAction, phones, siteUrl } from "@/constants";
import { serviceBySlug, serviceHref, services } from "@/constants/services";
import { photosCount, projectsCount } from "@/lib/format";
import { groupProjects, photoCounts } from "@/lib/gallery";
import { Reveal, RevealText } from "@/components/Reveal";

type Params = { params: { slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export const generateMetadata = ({ params }: Params): Metadata => {
  const s = serviceBySlug(params.slug);
  if (!s) return {};
  const url = serviceHref(s);
  return {
    title: { absolute: s.metaTitle },
    description: s.metaDescription,
    keywords: s.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: s.metaTitle,
      description: s.metaDescription,
      siteName: "Bajica Smederevo",
      locale: "sr_RS",
      images: [{ url: encodeURI(s.hero.src), alt: s.hero.alt }],
    },
    twitter: { card: "summary_large_image", title: s.metaTitle, description: s.metaDescription, images: [encodeURI(s.hero.src)] },
  };
};

// A service page, in the order of the client's own text: the name, the opening line and the main action above
// the photograph, "O usluzi", the kinds of floor (the epoxy page), "Šta obuhvata", "Oblasti primene", the work
// itself project by project, the band, questions, the other two services, contacts
const ServicePage = async ({ params }: Params) => {
  const s = serviceBySlug(params.slug);
  if (!s) notFound();
  const projects = await groupProjects(s.gallery);
  const photoCount = projects.reduce((n, p) => n + p.photos.length, 0);
  const others = services.filter((o) => o.slug !== s.slug);
  const counts = await photoCounts(others.map((o) => o.gallery));
  const url = `${siteUrl}${serviceHref(s)}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${url}#service`,
              name: s.title,
              serviceType: s.title,
              description: s.metaDescription,
              url,
              image: `${siteUrl}${encodeURI(s.hero.src)}`,
              provider: { "@id": `${siteUrl}/#firma` },
              areaServed: [
                { "@type": "City", name: "Smederevo" },
                { "@type": "Country", name: "Srbija" },
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Šta obuhvata",
                itemListElement: s.scope.map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: item } })),
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Početna", item: `${siteUrl}/` },
                { "@type": "ListItem", position: 2, name: "Usluge", item: `${siteUrl}/usluge` },
                { "@type": "ListItem", position: 3, name: s.title, item: url },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ],
        }}
      />
      <Navbar base="/" page="usluge" />
      <main id="top">
        {/* the first screen, in the home hero's manner: the name large on the warm white ground, the client's
            opening line and the two actions under it, then the work in its own colours with the job named */}
        <section className="mt-nav pt-6 sm:pt-8 lg:pt-10" aria-labelledby="usluga-h">
          <div className="wrap">
            <nav aria-label="Putanja" className="mb-5 text-small text-charcoal-600 lg:mb-7">
              <ol className="flex flex-wrap items-center gap-2">
                <li><a className="underline decoration-charcoal/30 underline-offset-4 hover:text-charcoal hover:decoration-current" href="/">Početna</a></li>
                <li aria-hidden="true">/</li>
                <li><a className="underline decoration-charcoal/30 underline-offset-4 hover:text-charcoal hover:decoration-current" href="/usluge">Usluge</a></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-charcoal">{s.name}</li>
              </ol>
            </nav>
            <h1 id="usluga-h" className="text-balance text-[clamp(32px,8.4vw,56px)] lg:text-[clamp(56px,5.6vw,84px)]">
              <RevealText text={s.title} onLoad stagger={0.06} />
            </h1>
            <Reveal onLoad delay={0.4} className="grid-12 mt-5 gap-y-6 lg:mt-8 lg:items-end">
              <p className="col-span-12 max-w-[62ch] text-lead lg:col-span-7">{s.lead}</p>
              <div className="col-span-12 flex items-center gap-3 lg:col-span-5 lg:justify-end">
                <a className="btn btn-primary group flex-1 sm:flex-none" href="#kontakt">
                  {heroAction}
                  <Arrow />
                </a>
                <a className="btn btn-text tabular-nums max-sm:hidden" href={phones[0].href}>
                  Pozovite {phones[0].label}
                </a>
                <a
                  className="grid size-12 flex-none place-items-center border border-charcoal/30 transition-colors hover:border-charcoal active:scale-95 sm:hidden"
                  href={phones[0].href}
                >
                  <Phone size={22} aria-hidden="true" />
                  <span className="sr-only">Pozovite nas telefonom</span>
                </a>
              </div>
            </Reveal>
            <HeroPhoto
              photo={s.hero}
              caption={s.heroCaption}
              sizes="(max-width: 1439px) 100vw, 1280px"
              priority
              bleed
              delay={250}
              className="mt-8 aspect-[4/3] sm:aspect-[16/9] lg:mt-10 lg:aspect-auto lg:h-[clamp(360px,54vh,540px)]"
            />
          </div>
        </section>

        {/* what the service is */}
        <section className="section" aria-labelledby="opis-h">
          <div className="wrap grid-12">
            <div className="col-span-12 lg:col-span-5">
              <h2 id="opis-h" className="mb-6"><RevealText text="O usluzi" /></h2>
              <div className="grid gap-5">
                <p className="text-lead">{s.about[0]}</p>
                {s.about.slice(1).map((p) => (
                  <p key={p.slice(0, 24)} className="text-charcoal-600">{p}</p>
                ))}
              </div>
              <a className="link group mt-8" href="#radovi">
                Pogledajte {photosCount(photoCount)} sa gradilišta
                <Arrow />
              </a>
            </div>
            <div className="relative col-span-12 mt-6 aspect-[4/3] overflow-hidden bg-stone-100 lg:col-span-6 lg:col-start-7 lg:mt-0 lg:aspect-auto lg:min-h-[520px]">
              <Photo photo={s.aboutPhoto} sizes="(max-width: 1023px) 100vw, 50vw" quality={85} />
            </div>
          </div>
        </section>

        {/* the kinds of floor: the name on the left, the client's paragraph beside it */}
        {s.kinds && (
          <section className="section pt-0 sm:pt-0 lg:pt-0" aria-labelledby="vrste-h">
            <div className="wrap">
              <h2 id="vrste-h" className="mb-head"><RevealText text="Vrste podova koje izvodimo" /></h2>
              <div className="border-b border-charcoal/15">
                {s.kinds.map((k) => (
                  <div key={k.name} className="grid-12 gap-y-3 border-t border-charcoal/15 py-8 lg:py-10">
                    <h3 className="col-span-12 text-h3 lg:col-span-4">{k.name}</h3>
                    <p className="col-span-12 max-w-[68ch] text-charcoal-600 lg:col-span-7 lg:col-start-6">{k.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* what it covers: the client's list, line by line */}
        <section className="section bg-stone-100" aria-labelledby="obuhvata-h">
          <div className="wrap grid-12">
            <div className="col-span-12 lg:col-span-4">
              <div className="section-head lg:sticky lg:top-[calc(var(--nav)+32px)]">
                <h2 id="obuhvata-h"><RevealText text="Šta obuhvata" /></h2>
                <p>Tačan obim posla i ponudu dogovaramo posle obilaska objekta.</p>
              </div>
            </div>
            <ul className={`squares col-span-12 grid content-start gap-x-gutter [--row-pad:1rem] lg:col-span-8 ${s.scope.length > 8 ? "sm:grid-cols-2" : ""}`}>
              {s.scope.map((item) => (
                <li key={item} className="border-t border-charcoal/15 py-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* where it applies */}
        <section className="section" aria-labelledby="primena-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="primena-h"><RevealText text="Oblasti primene" /></h2>
            </div>
            <dl className="grid-12 gap-y-0">
              {s.areas.map((a) => (
                <div key={a.name} className="col-span-12 grid content-start gap-1.5 border-t border-charcoal/15 py-5 sm:col-span-6 lg:col-span-4 lg:py-6">
                  <dt className="text-card font-medium">{a.name}</dt>
                  <dd className="max-w-[44ch] text-charcoal-600">{a.text}</dd>
                </div>
              ))}
            </dl>
            {s.areaPhotos && (
              <figure className="mt-12 lg:mt-16">
                <figcaption className="mb-5 text-card font-medium">Primeri primene sistema</figcaption>
                <ul className="grid grid-cols-2 gap-gutter sm:grid-cols-3 lg:grid-cols-6">
                  {s.areaPhotos.map((p) => (
                    <li key={p.src} className="grid gap-2">
                      <div className="relative aspect-square overflow-hidden bg-stone-100">
                        <Image src={p.src} alt={p.alt} fill sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 200px" className="object-cover" data-source="example" />
                      </div>
                      <span className="text-small text-charcoal-600">{p.caption}</span>
                    </li>
                  ))}
                </ul>
              </figure>
            )}
          </div>
        </section>

        {/* the work, project by project */}
        <section className="section scroll-mt-nav border-t border-charcoal/15" id="radovi" aria-labelledby="radovi-h">
          <div className="wrap">
            <div className="mb-head flex flex-wrap items-end justify-between gap-6">
              <div className="grid max-w-head gap-4">
                <h2 id="radovi-h"><RevealText text="Fotografije sa naših gradilišta" /></h2>
                <p className="max-w-[60ch] text-lead">{s.galleryLead}</p>
                <p className="text-charcoal-600">
                  {projectsCount(projects.length)}, {photosCount(photoCount)}. Kliknite na fotografiju da je vidite u punoj veličini.
                </p>
              </div>
              <a className="link group" href={`/galerija#${encodeURIComponent(s.gallery)}`}>
                Cela galerija
                <Arrow />
              </a>
            </div>
            <WorkGallery projects={projects} />
          </div>
        </section>

        <CtaBand line="Imate sličan posao? Pošaljite nam upit ili nas pozovite." />

        {/* questions */}
        <section className="section" aria-labelledby="pitanja-h">
          <div className="wrap grid-12">
            <div className="col-span-12 lg:col-span-4">
              <div className="section-head">
                <h2 id="pitanja-h"><RevealText text="Česta pitanja" /></h2>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 lg:col-start-6">
              <Faq items={s.faq} />
            </div>
          </div>
        </section>

        {/* the other two services */}
        <section className="section bg-stone-100" aria-labelledby="ostale-h">
          <div className="wrap">
            <div className="mb-head flex flex-wrap items-end justify-between gap-6">
              <h2 id="ostale-h"><RevealText text="Ostale usluge" /></h2>
              <a className="link group" href="/usluge">
                Pregled svih usluga
                <Arrow />
              </a>
            </div>
            <ServiceCards items={others} counts={counts} />
          </div>
        </section>

        <Kontakt title={`Zatražite ponudu: ${s.name.toLowerCase()}`} />
      </main>
      <Footer base="/" />
    </>
  );
};

export default ServicePage;
