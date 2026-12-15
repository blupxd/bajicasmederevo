import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Kontakt from "@/components/Kontakt";
import Navbar from "@/components/Navbar";
import ServiceCards from "@/components/ServiceCards";
import { siteUrl } from "@/constants";
import { serviceHref, services, servicesHub } from "@/constants/services";
import { photoCounts } from "@/lib/gallery";
import { RevealText } from "@/components/Reveal";

const title = "Usluge: restauracija, građevinski radovi, podovi | Bajica";
const description =
  "Restauracija kulturnog nasleđa, građevinski radovi za industrijske i poslovne prostore, epoksidni i mikrocementni podovi. Smederevo.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/usluge" },
  openGraph: { type: "website", url: "/usluge", title, description, siteName: "Bajica Smederevo", locale: "sr_RS" },
};

// The services hub: the firm's general text on the left, the kinds of work it names on the right, then the
// three service folders, each opening its page with the description and the photographs
const Usluge = async () => {
  const counts = await photoCounts(services.map((s) => s.gallery));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ItemList",
              itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: `${siteUrl}${serviceHref(s)}` })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Početna", item: `${siteUrl}/` },
                { "@type": "ListItem", position: 2, name: "Usluge", item: `${siteUrl}/usluge` },
              ],
            },
          ],
        }}
      />
      <Navbar base="/" page="usluge" />
      <main id="top" className="pt-nav">
        <section className="section" aria-labelledby="usluge-h">
          <div className="wrap grid-12">
            <div className="col-span-12 lg:col-span-7">
              <h1 id="usluge-h" className="mb-6 lg:mb-8">
                <RevealText text={servicesHub.title} onLoad />
              </h1>
              <div className="grid max-w-[64ch] gap-5">
                <p className="text-lead">{servicesHub.paragraphs[0]}</p>
                {servicesHub.paragraphs.slice(1).map((p) => (
                  <p key={p.slice(0, 24)} className="text-charcoal-600">{p}</p>
                ))}
              </div>
            </div>
            <aside className="col-span-12 mt-6 bg-stone-100 p-6 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:self-start lg:p-8" aria-labelledby="radimo-h">
              <h2 id="radimo-h" className="mb-5 text-h3">{servicesHub.listTitle}</h2>
              <ul className="squares grid gap-3">
                {servicesHub.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="section pt-0 sm:pt-0 lg:pt-0" aria-labelledby="folderi-h">
          <div className="wrap border-t border-charcoal/15 pt-12 lg:pt-16">
            <div className="section-head">
              <h2 id="folderi-h"><RevealText text="Tri oblasti rada" /></h2>
              <p>Izaberite uslugu da vidite šta obuhvata, gde je primenjujemo i fotografije sa naših gradilišta.</p>
            </div>
            <ServiceCards items={services} counts={counts} />
          </div>
        </section>

        <CtaBand line="Niste sigurni koja usluga vam treba? Opišite nam objekat." />
        <Kontakt />
      </main>
      <Footer base="/" />
    </>
  );
};

export default Usluge;
