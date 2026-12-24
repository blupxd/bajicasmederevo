// The three service pages (/usluge/<slug>), heritage first, as the client asked. "about", "kinds", "scope" and
// "areas" are the client's own texts (his "O usluzi", "Šta obuhvata", "Oblasti primene"), kept as he wrote them.
// The questions are answered from those same texts, nothing promised beyond them.
import { EP, G, H, type Caption, type Photo } from "./index";

export type Service = {
  slug: string;
  name: string; // short name: the nav panel, the path line
  short: string; // one line under the name: in small type under the h1, in the nav panel and on the cards
  footerName: string; // the footer's link: worded apart from the nav's, so no anchor text repeats
  title: string; // the h1 and the cards
  metaTitle: string; // under 60 characters, the brand included
  metaDescription: string; // at most ~135 characters: Google cuts the snippet at about 1000px
  keywords: string[];
  lead: string; // the line under the h1
  about: string[];
  kinds?: { name: string; text: string }[]; // the kinds of floor (the epoxy page only)
  scope: string[];
  areas: { name: string; text: string }[];
  gallery: string; // the folder under public/gallery whose projects the page shows
  galleryLead: string;
  hero: Photo;
  heroCaption: Caption; // the job the hero photograph shows
  heroMore?: { photo: Photo; caption: Caption }[]; // further hero photographs: the hero turns through them
  aboutPhoto: Photo;
  cardPhoto: Photo; // the folder card: home, hub, nav panel, "other services"
  navPhoto?: Photo; // in the nav panel and phone sheet in place of the card photograph
  cardMore?: Photo[]; // further card photographs: the card turns through them
  faq: { q: string; a: string }[];
};

// Asked on every page, answered the same way (the client's own wording on the home page)
const price = {
  q: "Od čega zavise cena i rok radova?",
  a: "Od veličine objekta, njegovog stanja, obima radova i izabranih materijala. Zato cenu i rok dajemo tek posle obilaska, u pisanoj ponudi, kako biste unapred znali šta plaćate i kada se radovi završavaju.",
};
const offer = {
  q: "Kako mogu da dobijem ponudu?",
  a: "Kontaktirajte nas i pošaljite osnovne informacije o objektu, lokaciji i radovima koje planirate. Fotografije, dimenzije i projektna dokumentacija, ukoliko je imate, pomažu nam da sagledamo obim posla. Kada je potrebno, dogovaramo obilazak objekta kako bismo pripremili preciznu ponudu.",
};

export const services: Service[] = [
  {
    slug: "restauracija-kulturnog-nasledja",
    name: "Restauracija kulturnog nasleđa",
    short: "Crkve, tvrđave, fasade i spomenici",
    footerName: "Restauracija i obnova nasleđa",
    title: "Restauracija kulturnog nasleđa",
    metaTitle: "Restauracija kulturnog nasleđa i fasada | Bajica Smederevo",
    metaDescription:
      "Restauracija, sanacija i obnova crkava, tvrđava, fasada i spomenika, prema uslovima zavoda za zaštitu spomenika kulture.",
    keywords: [
      "restauracija kulturnog nasleđa",
      "restauracija fasade",
      "sanacija fasade",
      "restauracija spomenika kulture",
      "restauracija kamena",
      "sanacija crkve",
      "Smederevo",
    ],
    lead: "Restauracija, sanacija i obnova objekata od kulturnog i istorijskog značaja, prema uslovima nadležnog zavoda za zaštitu spomenika kulture.",
    about: [
      "Bajica izvodi radove na restauraciji, sanaciji i obnovi objekata od kulturnog i istorijskog značaja. Cilj je da se zaustavi dalje propadanje, otklone oštećenja i sačuvaju izvorni materijali, arhitektonski detalji i karakter objekta.",
      "Radove izvodimo prema projektnoj dokumentaciji i uslovima nadležnog zavoda za zaštitu spomenika kulture. U zavisnosti od stanja objekta i predviđenih zahvata, primenjujemo tradicionalne tehnike i savremene materijale kompatibilne sa postojećom konstrukcijom i originalnim materijalima.",
    ],
    scope: [
      "Sanaciju oštećenih zidova, svodova, lukova i drugih konstruktivnih elemenata",
      "Obnovu fasada, tradicionalnih maltera, fasadne plastike i dekorativnih detalja",
      "Čišćenje, sanaciju i obnovu zidova i elemenata od opeke, uključujući obnovu fuga",
      "Čišćenje i restauraciju kamena na fasadama, zidovima, portalima, stubovima, stepeništima i spomenicima",
      "Sanaciju kamenih zidova i bedema, uključujući obnovu fuga i ponovno zidanje oštećenih delova prema projektu",
      "Popravku i dopunu oštećenih kamenih elemenata i izradu nedostajućih delova po uzoru na sačuvane originalne detalje",
      "Učvršćivanje i zaštitu kamenih površina od daljeg propadanja, u skladu sa vrstom kamena, stanjem površine i uslovima zaštite",
      "Sanaciju krovnih konstrukcija, krovnih pokrivača i limarije radi zaštite objekta od prodora vode",
      "Sanaciju oštećenja izazvanih vlagom i uređenje odvodnje u skladu sa projektom",
      "Obnovu i rekonstrukciju dotrajalih ili nedostajućih arhitektonskih elemenata prema dokumentaciji i očuvanim detaljima",
    ],
    areas: [
      { name: "Sakralni objekti", text: "Crkve, manastiri, kapele i prateće građevine" },
      { name: "Tvrđave i fortifikacije", text: "Bedemi, kule, kapije i drugi delovi odbrambenih kompleksa" },
      { name: "Spomenici i memorijalne celine", text: "Spomen-obeležja, postamenti i memorijalni kompleksi" },
      { name: "Objekti u istorijskim gradskim celinama", text: "Stare gradske kuće, zadužbine i javne zgrade" },
      { name: "Tradicionalno graditeljstvo", text: "Seoske kuće, konaci i prateći objekti koji čuvaju obeležja lokalne arhitekture" },
    ],
    gallery: "Restauracija i Očuvanje Kulturnog Nasleđa",
    galleryLead:
      "Sanacija Kule 9 Smederevske tvrđave, fasade i zvonika Hrama Svetog Đorđa, kapele Dine Mančića i fasada starih gradskih zgrada.",
    hero: {
      src: `${H}/Smederevska tvrđava - sanacija Tvrđava Kula 9/SAJT 2.webp`,
      alt: "Radnici na skeli uz kamene zidove Kule 9 Smederevske tvrđave",
      pos: "55% 50%",
    },
    heroCaption: { name: "Smederevska tvrđava", work: "sanacija Kule 9" },
    aboutPhoto: {
      src: `${H}/Kapela Dine Mančića - sanacija/KAPELA 2.webp`,
      alt: "Obnovljena kapela Dine Mančića sa žutom fasadom i bakarnom kupolom",
      pos: "50% 45%",
    },
    cardPhoto: {
      src: `${H}/Hram Svetog Đorđa - sanacija fasade/SAJT 1.webp`,
      alt: "Hram Svetog Đorđa u Smederevu pod skelom tokom sanacije fasade",
      pos: "50% 40%",
    },
    faq: [
      {
        q: "Da li radite na objektima pod zaštitom?",
        a: "Da. Radove izvodimo prema projektnoj dokumentaciji i uslovima nadležnog zavoda za zaštitu spomenika kulture. Među objektima na kojima smo radili su Smederevska tvrđava, Hram Svetog Đorđa i kapela Dine Mančića.",
      },
      {
        q: "Koje tehnike i materijale koristite?",
        a: "U zavisnosti od stanja objekta i predviđenih zahvata, primenjujemo tradicionalne tehnike i savremene materijale kompatibilne sa postojećom konstrukcijom i originalnim materijalima.",
      },
      price,
      offer,
    ],
  },
  {
    slug: "gradjevinski-radovi",
    name: "Građevinski radovi",
    short: "Izgradnja, sanacija, adaptacija i renoviranje",
    footerName: "Radovi za industriju, poslovne i stambene prostore",
    title: "Građevinski radovi za industrijske, poslovne i stambene prostore",
    metaTitle: "Građevinski radovi: industrija, poslovni i stambeni prostori",
    metaDescription:
      "Izgradnja, sanacija, adaptacija i renoviranje industrijskih, poslovnih i stambenih prostora. Radimo fazno, bez dugog zastoja.",
    keywords: [
      "građevinski radovi",
      "adaptacija poslovnog prostora",
      "sanacija industrijskih objekata",
      "renoviranje stana",
      "sanacija betona",
      "industrijski podovi",
      "iznajmljivanje skele",
      "Smederevo",
    ],
    lead: "Kompletne građevinske usluge za industrijske, poslovne i stambene prostore: od izgradnje i dogradnje do sanacije, adaptacije i renoviranja.",
    about: [
      "Bajica pruža kompletne građevinske usluge za industrijske, poslovne i stambene prostore, od izgradnje i dogradnje do sanacije, adaptacije i renoviranja postojećih objekata. Prostore prilagođavamo nameni, uslovima rada i potrebama klijenta, sa naglaskom na funkcionalnost, kvalitet izvođenja i dugotrajnost.",
      "Izvodimo grube građevinske i završne radove, obnavljamo dotrajale delove objekata i uređujemo unutrašnje i spoljašnje površine. Radove planiramo u dogovoru sa klijentom, uz usklađivanje sa organizacijom poslovanja i procesom proizvodnje. Prema potrebama objekta, izvođenje organizujemo fazno, tokom planiranih zastoja ili van radnog vremena.",
    ],
    scope: [
      "Izgradnju, dogradnju, rekonstrukciju i adaptaciju industrijskih i poslovnih objekata",
      "Adaptaciju i renoviranje stanova i drugih stambenih prostora",
      "Pripremne radove, uklanjanje dotrajalih obloga, rušenje i demontažu u okviru adaptacije, uz odvoz građevinskog otpada",
      "Izradu temelja, betonskih i armiranobetonskih konstrukcija",
      "Zidarske radove, izgradnju i sanaciju zidova, pregradnih zidova i otvora",
      "Sanaciju oštećenog betona, pukotina i dotrajalih delova konstrukcije prema projektu",
      "Izradu, popravku i sanaciju podova, košuljica i podnih podloga",
      "Sanaciju industrijskih podova, uključujući popravku pukotina, rupa i drugih oštećenja",
      "Postavljanje keramičkih pločica, kamena i drugih zidnih i podnih obloga",
      "Hidroizolacione i termoizolacione radove",
      "Izradu, obnovu i sanaciju fasada i fasadnih obloga",
      "Sanaciju i zamenu krovnih pokrivača, oluka i drugih limarskih elemenata",
      "Sanaciju, zamenu i farbanje zidnih i krovnih sendvič panela",
      "Bravarske radove, izradu, ugradnju i popravku metalnih konstrukcija, ograda, kapija i drugih metalnih elemenata",
      "Pripremu i farbanje metalnih konstrukcija, ograda i drugih metalnih elemenata, uključujući antikorozivnu zaštitu",
      "Malterisanje, gletovanje, molersko-farbarske i gipsarske radove",
      "Izradu pregradnih zidova, spuštenih plafona i obloga od gips-kartonskih ploča",
      "Ugradnju i zamenu vrata, prozora i drugih elemenata stolarije i bravarije",
      "Adaptaciju kancelarija, sanitarnih čvorova, garderoba, kuhinja i pomoćnih prostorija",
      "Izgradnju i sanaciju stepeništa, rampi, prilaza i utovarno-istovarnih površina",
      "Uređenje dvorišta, parkinga, pešačkih staza i drugih spoljašnjih površina",
      "Izradu i sanaciju kanala za odvodnjavanje, slivnika i drenažnih sistema",
      "Skelarske radove, montažu i demontažu cevaste skele",
      "Iznajmljivanje cevaste skele za građevinske, fasaderske i druge radove na visini",
      "Građevinsko održavanje objekata i popravke oštećenja nastalih tokom korišćenja",
    ],
    areas: [
      { name: "Industrijski i proizvodni objekti", text: "Fabrike, proizvodne hale, pogoni i radionice" },
      { name: "Skladišni i logistički prostori", text: "Magacini, distributivni centri i utovarno-istovarne zone" },
      { name: "Poslovni i administrativni objekti", text: "Kancelarije, poslovne zgrade, banke i administrativni centri" },
      { name: "Stambeni prostori", text: "Stanovi, kuće i zajednički delovi stambenih zgrada" },
      { name: "Trgovinski i prodajni prostori", text: "Lokali, prodavnice, supermarketi, tržni centri i izložbeni saloni" },
      { name: "Ugostiteljski i turistički objekti", text: "Hoteli, restorani, kafići i smeštajni objekti" },
      { name: "Zdravstveni objekti", text: "Ordinacije, poliklinike, laboratorije i prateći prostori" },
      { name: "Obrazovni i javni objekti", text: "Škole, vrtići, ustanove i drugi objekti javne namene" },
      { name: "Sportski i rekreativni prostori", text: "Sportske hale, teretane, fitnes centri i prateće prostorije" },
      { name: "Servisni i tehnički prostori", text: "Auto-servisi, garaže, tehničke prostorije i objekti za održavanje opreme" },
      { name: "Spoljašnje površine u sklopu objekata", text: "Dvorišta, parkinzi, prilazi, staze i manipulativne površine" },
    ],
    gallery: "Građevinski Radovi za Industrijske i Poslovne Prostore",
    galleryLead:
      "Sanacija bazena otpadnih voda u Železari Smederevo, epoxy sanacija betonskog poda u Metechu, sanacija kotla u Smurfit Westrocku, sanacija korozije i farbanje fasade od sendvič panela, brušenje betona, zidarski radovi, teraco podovi i stepeništa i obnova mermernih površina.",
    hero: {
      src: `${G}/Železara Smederevo - sanacija bazena otpadnih voda/SDC13703.webp`,
      alt: "Radnici premazuju zid bazena otpadnih voda u Železari Smederevo",
    },
    heroCaption: { name: "Železara Smederevo", work: "sanacija bazena otpadnih voda" },
    aboutPhoto: {
      src: `${G}/Bio Fil - sanacija teraco poda/SAJT 3.webp`,
      alt: "Saniran teraco pod u proizvodnoj hali Bio Fila",
    },
    cardPhoto: {
      src: `${G}/Bio Fil - sanacija teraco poda/IMG_5785.webp`,
      alt: "Majstori bruse pod u proizvodnoj hali Bio Fila",
      pos: "50% 60%",
    },
    navPhoto: {
      src: `${G}/Smurfit Westrock - radovi na sanaciji kotla/05-radovi-u-pumpnoj-stanici.webp`,
      alt: "Majstor Bajice u zaštitnom prsluku i šlemu radi kod pumpe u postrojenju",
      pos: "50% 72%",
    },
    faq: [
      {
        q: "Da li možete da radite dok objekat radi?",
        a: "Da. Radove planiramo u dogovoru sa klijentom, uz usklađivanje sa organizacijom poslovanja i procesom proizvodnje. Prema potrebama objekta, izvođenje organizujemo fazno, tokom planiranih zastoja ili van radnog vremena.",
      },
      {
        q: "Da li preuzimate kompletno renoviranje ili i pojedinačne radove?",
        a: "Možete nas angažovati za kompletno renoviranje prostora ili za pojedinačne radove. Obim posla dogovaramo prema stanju objekta, vašim potrebama i planiranom budžetu.",
      },
      price,
      offer,
    ],
  },
  {
    slug: "epoksidni-i-mikrocementni-podovi",
    name: "Epoksidni i mikrocementni podovi",
    short: "Industrijski i dekorativni epoksidni i mikrocementni podovi",
    footerName: "Epoksidni podovi i mikrocement",
    title: "Epoksidni i mikrocementni podovi",
    metaTitle: "Epoksidni i mikrocementni podovi | Bajica Smederevo",
    metaDescription:
      "Industrijski i dekorativni epoksidni podovi i dekorativni mikrocement, za unutrašnje i spoljašnje površine. Smederevo i Srbija.",
    keywords: [
      "epoksidni podovi",
      "epoxy pod",
      "industrijski epoksidni pod",
      "dekorativni epoksidni pod",
      "mikrocement",
      "mikrocementni pod",
      "podovi bez fuga",
      "Smederevo",
    ],
    // the small line under the name already names the floors: the lead says where they go and how the system is chosen
    lead: "Za unutrašnje i spoljašnje površine, sa sistemom koji biramo prema nameni prostora, stanju podloge i uslovima korišćenja.",
    about: [
      "Bajica izvodi industrijske i dekorativne epoksidne podove, kao i dekorativne mikrocementne podove. Epoksidni podovi spadaju među najkvalitetnija podna rešenja za industrijske i dekorativne prostore.",
      "Radimo sa vrhunskim materijalima, a sistem biramo prema nameni prostora, stanju podloge i uslovima korišćenja.",
    ],
    kinds: [
      {
        name: "Industrijski epoksidni podovi",
        text: "Industrijske epoksidne podove izvodimo različitim sistemima i premazima, u zavisnosti od opterećenja i uslova rada. Kada proizvodni proces zahteva otpornost na određene materije, biramo sistem koji odgovara tim zahtevima. Kako industrijski standardi sve više stavljaju naglasak na higijenu i lako održavanje, sve češće se traže epoksidni podovi bez fuga. Njihova zastupljenost će i dalje rasti zahvaljujući kvalitetu, otpornosti na habanje i jednostavnom čišćenju radnih površina.",
      },
      {
        name: "Dekorativni epoksidni podovi",
        text: "Dekorativni epoksidni podovi spadaju u luksuzne podne obloge zahvaljujući jedinstvenom izgledu i kvalitetu završne obrade. Izgled poda oblikujemo prema karakteru prostora i željama klijenta, pa je svaka izvedba unikatna.",
      },
      {
        name: "Dekorativni mikrocementni podovi",
        text: "Dekorativni mikrocementni podovi daju prostoru skladan izgled površine bez vidljivih fuga, uz ručno oblikovanu teksturu i izbor nijansi. Mikrocement se nanosi u tankim slojevima, pa je uz odgovarajuću pripremu pogodan i za obnovu postojećih podova od betona, teraca ili keramičkih pločica.",
      },
      {
        name: "Podovi za spoljašnje površine",
        text: "Za spoljašnje površine ugrađujemo epoksidne i mikrocementne sisteme namenjene eksterijeru, sa UV otpornom završnom zaštitom. Sistem biramo prema izloženosti suncu, padavinama i temperaturnim promenama, kao i prema potrebnoj protivkliznosti.",
      },
    ],
    scope: [
      "Pregled podloge i izbor sistema prema nameni prostora i uslovima korišćenja",
      "Brušenje i pripremu podloge, sanaciju oštećenja i izravnavanje po potrebi",
      "Ugradnju industrijskih epoksidnih podova sa glatkom ili protivkliznom završnom obradom i otpornošću prilagođenom uslovima rada",
      "Izradu dekorativnih epoksidnih podova prema željenom izgledu prostora",
      "Izradu dekorativnih mikrocementnih podova u odabranoj nijansi i teksturi, uz završni zaštitni premaz",
      "Ugradnju epoksidnih i mikrocementnih sistema za spoljašnje površine, sa UV otpornom završnom zaštitom",
      "Sanaciju i obnovu postojećih podova u skladu sa stanjem podloge",
    ],
    areas: [
      {
        name: "Industrijski i tehnički prostori",
        text: "Prehrambena, farmaceutska, metalna, automobilska i hemijska industrija, kao i magacini, logistički centri, radionice, servisi i garaže",
      },
      {
        name: "Poslovni i javni prostori",
        text: "Kancelarije, prodajni objekti, izložbeni saloni, recepcije, galerije, saloni lepote i ordinacije",
      },
      { name: "Ugostiteljski i turistički objekti", text: "Hoteli, restorani, kafići, barovi i apartmani" },
      {
        name: "Stambeni enterijeri",
        text: "Dnevne sobe, kuhinje, trpezarije, hodnici i stepeništa, kao i kupatila uz sistem predviđen za vlažne prostore",
      },
      { name: "Spoljašnje površine", text: "Terase, balkoni, ulazni platoi, spoljašnja stepeništa i bašte ugostiteljskih objekata" },
    ],
    gallery: "Epoksidni i mikrocementni podovi",
    galleryLead:
      "Dekorativni i industrijski epoksidni podovi i mikrocement: priprema podloge, nanošenje slojeva i završen pod.",
    // the wide frame takes only landscape photographs of 3200px: the upright ones showed a strip of floor in it
    // and the 750px catalogue pictures came out blurred (2026-12-24)
    hero: {
      src: `${EP}/08-zavrsen-pod.webp`,
      alt: "Završen svetlosivi epoxy pod u prostoriji sa belim zidovima",
      pos: "50% 60%",
    },
    heroCaption: { name: "Industrijski epoxy pod" },
    // the client asked for the floors' big photograph and card to turn through several
    heroMore: [
      {
        photo: { src: `${EP}/07-osnovni-premaz.webp`, alt: "Majstor valjkom nanosi osnovni premaz na betonski pod", pos: "50% 55%" },
        caption: { name: "Nanošenje osnovnog premaza" },
      },
      {
        photo: { src: `${EP}/06-priprema-podloge.webp`, alt: "Majstori pripremaju betonsku podlogu za epoxy pod", pos: "50% 60%" },
        caption: { name: "Priprema podloge" },
      },
    ],
    aboutPhoto: {
      src: `${EP}/11-nanosenje-zavrsnog-sloja.webp`,
      alt: "Majstor valjkom nanosi završni sloj sivog epoksidnog poda",
      pos: "50% 8%",
    },
    cardPhoto: {
      src: `${EP}/03-posipanje-cipsa.webp`,
      alt: "Majstor posipa dekorativni čips po svežem epoksidnom podu",
      pos: "50% 35%",
    },
    cardMore: [
      { src: `${EP}/02-dekorativni-pod-salon.webp`, alt: "Dekorativni epoxy pod u salonu" },
      { src: `${EP}/13-pod-garderoba.webp`, alt: "Epoxy pod sa čipsom u garderobi" },
      { src: `${EP}/01-dekorativni-epoksidni-pod.webp`, alt: "Dekorativni epoxy pod visokog sjaja", pos: "50% 72%" },
    ],
    faq: [
      {
        q: "Kako birate sistem poda?",
        a: "Prema nameni prostora, stanju podloge i uslovima korišćenja. Kada proizvodni proces zahteva otpornost na određene materije, biramo sistem koji odgovara tim zahtevima.",
      },
      {
        q: "Da li se mikrocement može naneti preko postojećeg poda?",
        a: "Mikrocement se nanosi u tankim slojevima, pa je uz odgovarajuću pripremu pogodan i za obnovu postojećih podova od betona, teraca ili keramičkih pločica.",
      },
      {
        q: "Da li radite epoksidne i mikrocementne podove na otvorenom?",
        a: "Da. Za spoljašnje površine ugrađujemo epoksidne i mikrocementne sisteme namenjene eksterijeru, sa UV otpornom završnom zaštitom. Sistem biramo prema izloženosti suncu, padavinama i temperaturnim promenama, kao i prema potrebnoj protivkliznosti.",
      },
      price,
      offer,
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const serviceHref = (s: Service) => `/usluge/${s.slug}`;

// The hub (/usluge): the client's general text; under it, "Šta radimo" lists every line of the three services'
// "Šta obuhvata" (the client wants all of them on the page, for search)
export const servicesHub = {
  title: "Usluge",
  paragraphs: [
    "Bajica je porodična građevinska firma iz Smedereva koja od 1980-ih godina izvodi sve vrste građevinskih radova na stambenim, poslovnim, industrijskim i javnim objektima. Gradimo nove objekte, a postojeće adaptiramo, saniramo i obnavljamo. Izvodimo i fasaderske, podopolagačke i druge završne radove, kao samostalne poslove ili u sklopu kompletne izgradnje i renoviranja.",
    "Posebno iskustvo imamo u restauraciji i obnovi objekata pod zaštitom, gde radove izvodimo u skladu sa uslovima nadležnog zavoda za zaštitu spomenika kulture. U industrijskim i poslovnim objektima izvodimo građevinske radove, sanacije i renoviranja, uz planiranje radova prema načinu na koji se prostor koristi. Izrađujemo i industrijske i dekorativne epoksidne podove, kao i dekorativne mikrocementne podove.",
  ],
  listTitle: "Šta radimo",
};
