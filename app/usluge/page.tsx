import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Kontakt from "@/components/Kontakt";
import Navbar from "@/components/Navbar";
import PageHead from "@/components/PageHead";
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

// The services hub: the firm's general text, everything the three services cover ("Šta radimo"), then the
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
      <main id="top">
        <PageHead id="usluge-h" title={servicesHub.title}>
          <p className="text-lead text-stone-50">{servicesHub.paragraphs[0]}</p>
          {servicesHub.paragraphs.slice(1).map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </PageHead>

        {/* everything the three services cover, line by line, each list under its service (the client wants
            every kind of work on this page, so people find it when they search) */}
        <section className="section" aria-labelledby="radimo-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="radimo-h"><RevealText text={servicesHub.listTitle} /></h2>
            </div>
            <div className="grid-12 gap-y-12">
              {services.map((s) => (
                <div key={s.slug} className="col-span-12 md:col-span-6 lg:col-span-4">
                  <h3 className="border-t-2 border-charcoal pt-4 text-h3">
                    <a className="underline decoration-charcoal/25 underline-offset-4 transition-colors hover:decoration-current" href={serviceHref(s)}>
                      {s.title}
                    </a>
                  </h3>
                  <ul className="squares mt-5 grid gap-3 [--row-pad:0px]">
                    {s.scope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-stone-100" aria-labelledby="folderi-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="folderi-h"><RevealText text="Tri oblasti rada" /></h2>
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
