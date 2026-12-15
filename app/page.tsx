import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HomeFaq from "@/components/HomeFaq";
import { About, ReferencesTeaser, ServicesTeaser, Steps } from "@/components/HomeSections";
import Kontakt from "@/components/Kontakt";
import Navbar from "@/components/Navbar";
import { services } from "@/constants/services";
import { photoCounts } from "@/lib/gallery";

/* type: service (site-kind other). The home page keeps the old site's order: who we are, what we do, how to
   reach us. The hero (the slogan large across the width, two photographs under it), the three service folders (each leading
   to its page under /usluge), the green band about the firm with its three figures, the references, the three
   steps, the call-to-action band, questions, contacts */
export default async function Home() {
  const counts = await photoCounts(services.map((s) => s.gallery));
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <ServicesTeaser counts={counts} />
        <About />
        <ReferencesTeaser />
        <Steps />
        <CtaBand />
        <HomeFaq />
        <Kontakt />
      </main>
      <Footer />
    </>
  );
}
