// All site copy and photo assignments live here. Every photograph under public/gallery is the client's own.
// The wording follows the old site (bajica.rs) and the client's notes; where a line is his own, it is kept as he wrote it.

export const H = "/gallery/Restauracija i Očuvanje Kulturnog Nasleđa";
export const G = "/gallery/Građevinski Radovi za Industrijske i Poslovne Prostore";
export const E = "/gallery/Epoksidni i mikrocementni podovi";
// the floors' one folder: the client's photographs and the six he sent from the system's maker, mixed as he asked
export const EP = `${E}/Epoksidni i mikrocementni podovi`;

export const siteUrl = "https://www.bajica.rs";

// The client's two lines, written as the client writes them; the first is the main one
export const phones = [
  { label: "069/164-2093", href: "tel:+381691642093", e164: "+381691642093" },
  { label: "063/24-34-62", href: "tel:+38163243462", e164: "+38163243462" },
];

export const contact = {
  phone: phones[0].label,
  phoneHref: phones[0].href,
  email: "info@bajica.rs",
  town: "Smederevo",
};

export const social = [{ label: "Instagram", href: "https://www.instagram.com/bajicasmederevo/" }];

export const mainAction = { label: "Zatražite ponudu", href: "#kontakt" };
export const navAction = "Pošaljite upit"; // the bar's button
export const heroAction = "Zakažite obilazak"; // the heroes' button

export type Photo = { src: string; alt: string; pos?: string };

// A photograph's caption: the job it shows and where its photographs are
export type Caption = { name: string; work?: string; href?: string };

export const hero = {
  // the old site's hero in the new look: the firm's name (read out, not shown: the logo sits right above), the
  // client's slogan on two lines, the old site's paragraph with the epoxy and microcement floors added as he asked
  name: "Bajica Smederevo",
  titleLines: ["Oživljavamo istoriju,", "gradimo budućnost"],
  lead: "Porodična građevinska firma sa tradicijom od tri generacije, specijalizovana za sve vrste radova: od sanacija, fasada i restauracije objekata do industrijskih i dekorativnih epoksidnih i mikrocementnih podova. Kvalitet, tradicija i pažnja prema detaljima su naš prioritet.",
  // the old site's own button
  more: { label: "Pogledajte naše radove", href: "/galerija" },
  // the slogan's two halves in two photographs, in their own colours: the fortress tower under scaffolding
  // (the gallery's "SAJT 3" of Kula 9 cut above the site fence) and a new epoxy floor going down
  photos: [
    {
      photo: { src: "/assets/hero-kula-9.webp", alt: "Kula 9 Smederevske tvrđave pod skelom tokom sanacije" } as Photo,
      caption: {
        name: "Smederevska tvrđava",
        work: "sanacija Kule 9",
        href: `/galerija#${encodeURIComponent("Smederevska tvrđava - sanacija Tvrđava Kula 9")}`,
      } as Caption,
    },
    {
      photo: {
        src: `${EP}/11-nanosenje-zavrsnog-sloja.webp`,
        alt: "Majstor valjkom nanosi završni sloj sivog epoksidnog poda",
        pos: "50% 48%",
      } as Photo,
      caption: { name: "Epoksidni podovi", href: "/usluge/epoksidni-i-mikrocementni-podovi" } as Caption,
    },
  ],
};

// The home page's way into the three services (the services themselves: constants/services.ts)
export const servicesIntro = { id: "usluge", title: "Naše usluge" };

// The grey band (the logo's grey): the old site's "O nama" and its quote, in the client's words
export const about = {
  id: "o-nama",
  label: "O nama",
  title: "Tri generacije tradicije i kvaliteta u svim građevinskim projektima",
  lead:
    "Od restauracija i sanacija do modernizacije prostora pružamo vrhunska građevinska rešenja, spajajući kvalitet, preciznost i inovativne metode.",
  more:
    "Posvećeni smo kvalitetu, inovacijama i dugotrajnosti, sa ciljem da ispunimo sve vaše građevinske potrebe i nadmašimo očekivanja. Svakom projektu pristupamo profesionalno, kombinujući tradicionalne vrednosti i moderne tehnike za stvaranje trajnih i inspirativnih prostora.",
  quote: "Trudimo se da pružimo vrhunske građevinske usluge i rešenja koja osiguravaju najbolje rezultate.",
  // the old site kept its three figures here, under "O nama"
  facts: [
    { label: "Osnovani", value: "1980-ih godina" },
    { label: "Završeni projekti", value: "1000+" },
    { label: "Područje rada", value: "Cela Srbija" },
  ],
  photo: {
    src: `${H}/Kapela Dine Mančića - sanacija/2019_11_04_15_35_IMG_1740.webp`,
    alt: "Majstori na skeli tokom sanacije kapele Dine Mančića",
    pos: "50% 55%",
  } as Photo,
};

// The moving strip of photographs on the home page (the old site had one): real jobs only, heritage and industry
export const strip: Photo[] = [
  { src: `${H}/Smederevska tvrđava - sanacija Tvrđava Kula 9/SAJT 3.webp`, alt: "Kula 9 Smederevske tvrđave pod skelom" },
  { src: `${H}/Gimnazija Smederevo - sanacija fasade/IMG_0737.webp`, alt: "Fasada Gimnazije u Smederevu posle sanacije" },
  { src: `${G}/Buda bar - izrada teraco poda/SAJT 1.webp`, alt: "Novi teraco pod u Buddha Baru u Beogradu" },
  { src: `${G}/Železara Smederevo - sanacija bazena otpadnih voda/SDC13703.webp`, alt: "Sanacija bazena otpadnih voda u Železari Smederevo" },
  { src: `${H}/Kapela Dine Mančića - sanacija/KAPELA 2.webp`, alt: "Obnovljena kapela Dine Mančića" },
  { src: `${G}/Kalemegdan business centar - restauracija teraco stepeništa/2.webp`, alt: "Majstori restauriraju teraco stepenište" },
  { src: `${H}/Hram Svetog Đorđa - sanacija fasade/SAJT 1.webp`, alt: "Hram Svetog Đorđa pod skelom tokom sanacije fasade" },
  { src: `${G}/Metech - epoxy sanacija poda/IMG_5082.webp`, alt: "Priprema betonskog poda za epoxy sanaciju u Metechu" },
  { src: `${G}/Smurfit Westrock - radovi na sanaciji kotla/04-skela-uz-postrojenje.webp`, alt: "Skela uz kotao u Smurfit Westrocku tokom sanacije" },
  { src: `${G}/Poslovni objekat - sanacija korozije i farbanje fasade (sendvič panela)/01-radovi-na-fasadi.webp`, alt: "Sanacija korozije i farbanje fasade od sendvič panela sa radne platforme" },
  { src: `${H}/Sanacija fasade Kralja Petra/SAJT 1.webp`, alt: "Obnovljena fasada zgrade u ulici Kralja Petra" },
  { src: `${H}/Kapela Dine Mančića - sanacija/2019_11_04_15_35_IMG_1740.webp`, alt: "Majstori na skeli oko kapele Dine Mančića" },
];

// The three steps. The client wants new, themed pictures here (not the site photographs used before): put them in
// public/assets/koraci/ and give each step its `photo`; until then the steps stand as numbers and words.
export const steps: { id: string; title: string; items: { title: string; text: string; photo?: Photo }[] } = {
  id: "postupak",
  title: "Od upita do završenih radova u tri koraka",
  items: [
    {
      title: "Obilazimo objekat",
      text: "Dolazimo na lokaciju, procenjujemo stanje i dogovaramo šta treba uraditi.",
      // photo: { src: "/assets/koraci/obilazak.webp", alt: "Pregled objekta pre početka radova" },
    },
    {
      title: "Šaljemo ponudu i plan",
      text: "Dobijate pisanu ponudu sa opisom radova, materijalima i rokovima.",
      // photo: { src: "/assets/koraci/ponuda.webp", alt: "Ponuda i plan radova" },
    },
    {
      title: "Izvodimo i predajemo radove",
      text: "Radove izvodi naš tim, a objekat predajemo uredan i spreman za upotrebu.",
      // photo: { src: "/assets/koraci/predaja.webp", alt: "Završen i uredan prostor" },
    },
  ],
};

// Questions on the home page, as the client set them: the last one is how to get an offer
export const homeFaq = [
  {
    q: "Od čega zavise cena i rok radova?",
    a: "Od veličine objekta, njegovog stanja, obima radova i izabranih materijala. Zato cenu i rok dajemo tek posle obilaska, u pisanoj ponudi, kako biste unapred znali šta plaćate i kada se radovi završavaju.",
  },
  {
    q: "Da li radite van Smedereva?",
    a: "Da. Sedište nam je u Smederevu, a radove izvodimo širom Srbije, za privatne investitore, firme i javne ustanove.",
  },
  {
    q: "Da li preuzimate kompletno renoviranje ili i pojedinačne radove?",
    a: "Možete nas angažovati za kompletno renoviranje prostora ili za pojedinačne radove. Obim posla dogovaramo prema stanju objekta, vašim potrebama i planiranom budžetu.",
  },
  {
    q: "Kako mogu da dobijem ponudu?",
    a: "Kontaktirajte nas i pošaljite osnovne informacije o objektu, lokaciji i radovima koje planirate. Fotografije, dimenzije i projektna dokumentacija, ukoliko je imate, pomažu nam da sagledamo obim posla. Kada je potrebno, dogovaramo obilazak objekta kako bismo pripremili preciznu ponudu.",
  },
];

// The 404 page's photograph (not used on the home page)
export const notFoundPhoto: Photo = {
  src: `${H}/Hram Svetog Đorđa - sanacija fasade/SAJT 3.webp`,
  alt: "Majstor sa kofom maltera na skeli Hrama Svetog Đorđa",
  pos: "60% 50%",
};

// The gallery's folders (public/gallery/<folder>), in the order the client asked for: heritage first.
// A folder not listed here still shows, after these, under its own name.
export const galleryGroups: { folder: string; title: string; service: string }[] = [
  {
    folder: "Restauracija i Očuvanje Kulturnog Nasleđa",
    title: "Restauracija kulturnog nasleđa",
    service: "restauracija-kulturnog-nasledja",
  },
  {
    folder: "Građevinski Radovi za Industrijske i Poslovne Prostore",
    title: "Građevinski radovi za industrijske, poslovne i stambene prostore",
    service: "gradjevinski-radovi",
  },
  {
    folder: "Epoksidni i mikrocementni podovi",
    title: "Epoksidni i mikrocementni podovi",
    service: "epoksidni-i-mikrocementni-podovi",
  },
];
