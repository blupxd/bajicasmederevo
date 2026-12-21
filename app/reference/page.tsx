import type { Metadata } from "next";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Kontakt from "@/components/Kontakt";
import Navbar from "@/components/Navbar";
import { siteUrl } from "@/constants";
import { references } from "@/constants/references";
import PageHead from "@/components/PageHead";

const title = "Reference: za koga smo radili | Bajica Smederevo";
const description =
  "Ustanove, firme i objekti za koje smo radili: Beli dvor, Akademija nauka, Institut Torlak, Hemofarm, Smederevska tvrđava i drugi.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/reference" },
  openGraph: { type: "website", url: "/reference", title, description, siteName: "Bajica Smederevo", locale: "sr_RS" },
};

// The reference list as the client gave it: one name a row, numbered, in his order, in three columns on a wide
// screen. The photographs of the work live in the gallery.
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
            itemListElement: references.map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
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
    <main id="top">
      <PageHead id="reference-h" title="Reference">
        <p className="text-lead">Ustanove, firme i objekti za koje smo radili, u Smederevu, Beogradu, Kovinu i širom Srbije.</p>
      </PageHead>
      <section className="section" aria-label="Spisak referenci">
        <div className="wrap">
          <ol className="gap-x-gutter sm:columns-2 lg:columns-3">
            {references.map((name, i) => (
              <li key={name} className="flex break-inside-avoid items-baseline gap-4 border-t border-charcoal/15 py-3.5">
                <span className="w-7 flex-none text-small tabular-nums text-stone-500" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-card">{name}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Kontakt title="Zatražite ponudu za vaš objekat" />
    </main>
    <Footer base="/" />
  </>
);

export default Reference;
