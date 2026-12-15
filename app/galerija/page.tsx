import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Galerija from "@/components/Galerija";
import JsonLd from "@/components/JsonLd";
import Kontakt from "@/components/Kontakt";
import Navbar from "@/components/Navbar";
import { siteUrl } from "@/constants";
import { allGroups } from "@/lib/gallery";

const title = "Galerija radova | Bajica Smederevo";
const description =
  "Fotografije sa naših gradilišta: restauracija kulturnog nasleđa, građevinski radovi, epoksidni i mikrocementni podovi.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/galerija" },
  openGraph: { type: "website", url: "/galerija", title, description, siteName: "Bajica Smederevo", locale: "sr_RS" },
};

// Reads public/gallery: one folder a kind of work (heritage first), one subfolder a project, its photographs inside
const Gallery = async () => {
  const groups = await allGroups();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Početna", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: "Galerija radova", item: `${siteUrl}/galerija` },
          ],
        }}
      />
      <Navbar base="/" page="galerija" />
      <main id="top">
        <Galerija groups={groups} />
        <Kontakt title="Imate sličan posao? Zatražite ponudu" />
      </main>
      <Footer base="/" />
    </>
  );
};

export default Gallery;
