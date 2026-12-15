import type { Metadata } from "next";
import Arrow from "@/components/Arrow";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Kontakt from "@/components/Kontakt";
import Navbar from "@/components/Navbar";
import { galleryGroups, siteUrl } from "@/constants";
import { referenceHref, references } from "@/constants/references";
import { RevealText } from "@/components/Reveal";

const title = "Reference: objekti na kojima smo radili | Bajica Smederevo";
const description =
  "Spisak objekata na kojima smo radili: Smederevska tvrđava, Hram Svetog Đorđa, Železara Smederevo, Gimnazija i drugi.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/reference" },
  openGraph: { type: "website", url: "/reference", title, description, siteName: "Bajica Smederevo", locale: "sr_RS" },
};

const kind = (group?: string) => galleryGroups.find((g) => g.folder === group);

// The whole reference list: a numbered row an object, the work done on it, the kind of work (its service
// page), and the way to its photographs in the gallery
const Reference = () => (
  <>
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ItemList",
            name: "Reference",
            numberOfItems: references.length,
            itemListElement: references.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: `${r.name}: ${r.work}` })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Početna", item: `${siteUrl}/` },
              { "@type": "ListItem", position: 2, name: "Reference", item: `${siteUrl}/reference` },
            ],
          },
        ],
      }}
    />
    <Navbar base="/" page="reference" />
    <main id="top" className="pt-nav">
      <section className="section" aria-labelledby="reference-h">
        <div className="wrap">
          <div className="section-head">
            <h1 id="reference-h"><RevealText text="Reference" onLoad /></h1>
            <p>
              Objekti na kojima smo radili, od spomenika kulture do industrijskih pogona. Uz svaki je vrsta radova i put do fotografija sa
              gradilišta.
            </p>
          </div>
          <ol className="border-b border-charcoal/15">
            {references.map((r, i) => {
              const href = referenceHref(r);
              const k = kind(r.group);
              return (
                <li key={r.name} className="grid-12 items-baseline gap-y-1 border-t border-charcoal/15 py-5 lg:py-6">
                  <span className="col-span-2 text-small tabular-nums text-stone-500 sm:col-span-1" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="col-span-10 grid gap-1 sm:col-span-11 lg:col-span-5">
                    <h2 className="text-h3">{r.name}</h2>
                    <p className="text-charcoal-600">{r.work}</p>
                  </div>
                  <p className="col-span-10 col-start-3 sm:col-span-11 sm:col-start-2 lg:col-span-4 lg:col-start-7">
                    {k && (
                      <a
                        className="inline-block py-1 text-charcoal-600 underline decoration-charcoal/25 underline-offset-4 transition-colors hover:text-charcoal hover:decoration-current"
                        href={`/usluge/${k.service}`}
                        aria-label={`${k.title}: usluga u okviru koje smo radili ${r.name}`}
                      >
                        {k.title}
                      </a>
                    )}
                  </p>
                  {href && (
                    <a
                      className="link group col-span-10 col-start-3 py-1 sm:col-span-11 sm:col-start-2 lg:col-span-2 lg:col-start-11 lg:justify-self-end"
                      href={href}
                      aria-label={`Fotografije: ${r.name}`}
                    >
                      Fotografije
                      <Arrow />
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <Kontakt title="Imate sličan objekat? Zatražite ponudu" />
    </main>
    <Footer base="/" />
  </>
);

export default Reference;
