import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HomeFaq from "@/components/HomeFaq";
import { About, ServicesTeaser, Steps } from "@/components/HomeSections";
import Kontakt from "@/components/Kontakt";
import Navbar from "@/components/Navbar";
import WorkStrip from "@/components/WorkStrip";
import { services } from "@/constants/services";
import { photoCounts } from "@/lib/gallery";

/* type: service (site-kind other). The home page in the order the client set (2026-12-21): the first screen (the
   logo, the slogan, the old site's paragraph, two photographs), the grey band about the firm with its three
   figures, the three service folders (each leading to its page under /usluge), the moving strip of photographs
   (the old site had one), the three steps, the call-to-action band, questions, contacts */
export default async function Home() {
  const counts = await photoCounts(services.map((s) => s.gallery));
  return (
    <>
      <Navbar heroLogo />
      <main id="top">
        <Hero />
        <About />
        <ServicesTeaser counts={counts} />
        <WorkStrip />
        <Steps />
        <CtaBand />
        <HomeFaq />
        <Kontakt />
      </main>
      <Footer />
    </>
  );
}
