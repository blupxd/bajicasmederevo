// The reference list: the objects we worked on, each with the work done. Every row here comes from a project
// folder in public/gallery (so each one has photographs behind it); add the client's further references as rows
// without `projects`. The order here is also the order of projects inside each gallery group.

const HG = "Restauracija i Očuvanje Kulturnog Nasleđa";
const GG = "Građevinski Radovi za Industrijske i Poslovne Prostore";
const EG = "Epoksidni i mikrocementni podovi";

export type Reference = {
  name: string;
  work: string;
  group?: string; // the gallery folder
  projects?: string[]; // its project folders; the first one is where "Fotografije" leads
};

export const references: Reference[] = [
  { name: "Smederevska tvrđava", work: "Sanacija Kule 9", group: HG, projects: ["Smederevska tvrđava - sanacija Tvrđava Kula 9"] },
  {
    name: "Hram Svetog Đorđa, Smederevo",
    work: "Sanacija fasade i statička sanacija zvonika",
    group: HG,
    projects: ["Hram Svetog Đorđa - sanacija fasade", "Hram Svetog Đorđa - statička sanacija zvonika"],
  },
  { name: "Kapela Dine Mančića", work: "Sanacija kapele", group: HG, projects: ["Kapela Dine Mančića - sanacija"] },
  { name: "Gimnazija Smederevo", work: "Sanacija fasade", group: HG, projects: ["Gimnazija Smederevo - sanacija fasade"] },
  { name: "Zgrada u ulici Kralja Petra", work: "Sanacija fasade", group: HG, projects: ["Sanacija fasade Kralja Petra"] },
  {
    name: "Železara Smederevo",
    work: "Sanacija bazena otpadnih voda",
    group: GG,
    projects: ["Železara Smederevo - sanacija bazena otpadnih voda"],
  },
  {
    name: "Centar za kulturu Smederevo",
    work: "Sanacija mermernih površina",
    group: GG,
    projects: ["Centar za kulturu Smederevo - sanacija mermernih površina"],
  },
  {
    name: "Kalemegdan business centar",
    work: "Restauracija teraco stepeništa",
    group: GG,
    projects: ["Kalemegdan business centar - restauracija teraco stepeništa"],
  },
  { name: "Bio Fil", work: "Sanacija teraco poda", group: GG, projects: ["Bio Fil - sanacija teraco poda"] },
  { name: "Buda bar", work: "Izrada teraco poda", group: GG, projects: ["Buda bar - izrada teraco poda"] },
  { name: "Meteh", work: "Sanacija epoksidnog poda", group: EG, projects: ["Meteh - Epoxy sanacija poda"] },
];

// A project folder's name as a heading: the client's folder names read "Objekat - radovi"
const titles: Record<string, string> = {
  "Smederevska tvrđava - sanacija Tvrđava Kula 9": "Smederevska tvrđava: sanacija Kule 9",
  "Sanacija fasade Kralja Petra": "Sanacija fasade u ulici Kralja Petra",
  "Izrada Epoxy poda": "Izrada epoksidnog poda",
  "Meteh - Epoxy sanacija poda": "Meteh: sanacija epoksidnog poda",
};
export const projectTitle = (folder: string) => titles[folder] ?? folder.replace(" - ", ": ");

// Where a project sits in its group: the folders named here first, then the reference list's order, then the rest by name
const first = ["Izrada epoksidnih i mikrocementnih podova", "Izrada Epoxy poda"];
const order = [...first, ...references.flatMap((r) => r.projects ?? [])];
export const projectRank = (folder: string) => {
  const i = order.indexOf(folder);
  return i === -1 ? order.length : i;
};

// The gallery anchor of a reference's photographs
export const referenceHref = (r: Reference) => (r.projects?.length ? `/galerija#${encodeURIComponent(r.projects[0])}` : undefined);
