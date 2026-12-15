import path from "path";
import { promises as fs } from "fs";
import sharp from "sharp";
import { galleryGroups } from "@/constants";
import { projectRank, projectTitle } from "@/constants/references";

const ROOT = path.join(process.cwd(), "public/gallery");
const IMAGE = /\.(jpe?g|png|webp)$/i;

// A photograph with its own proportions, so a grid can show it uncropped and reserve its space before it loads
export type Shot = { src: string; w: number; h: number };
export type Project = { folder: string; title: string; photos: Shot[] };
export type Group = { folder: string; title: string; service?: string; projects: Project[] };

const sizes = new Map<string, { w: number; h: number }>();
const size = async (file: string) => {
  const known = sizes.get(file);
  if (known) return known;
  const m = await sharp(file).metadata();
  // EXIF orientations 5-8 are stored on their side
  const turned = (m.orientation ?? 1) >= 5;
  const s = { w: (turned ? m.height : m.width) ?? 4, h: (turned ? m.width : m.height) ?? 3 };
  sizes.set(file, s);
  return s;
};

// The photographs of one project folder (public/gallery/<group>/<project>), as site paths with their sizes
export const projectPhotos = async (group: string, project: string): Promise<Shot[]> => {
  const dir = path.join(ROOT, group, project);
  const files = (await fs.readdir(dir)).filter((f) => IMAGE.test(f)).sort((a, b) => a.localeCompare(b, "sr", { numeric: true }));
  return Promise.all(files.map(async (f) => ({ src: `/gallery/${group}/${project}/${f}`, ...(await size(path.join(dir, f))) })));
};

// One group's project folders: the reference list's order first, then the rest by name
export const groupProjects = async (group: string): Promise<Project[]> => {
  const dirs = (await fs.readdir(path.join(ROOT, group), { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name);
  dirs.sort((a, b) => projectRank(a) - projectRank(b) || a.localeCompare(b, "sr", { numeric: true }));
  const projects = await Promise.all(dirs.map(async (folder) => ({ folder, title: projectTitle(folder), photos: await projectPhotos(group, folder) })));
  return projects.filter((p) => p.photos.length > 0);
};

// Every group for the gallery page, in the order set in constants (heritage first); unlisted folders follow
export const allGroups = async (): Promise<Group[]> => {
  const onDisk = (await fs.readdir(ROOT, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name);
  const listed = galleryGroups.filter((g) => onDisk.includes(g.folder));
  const rest = onDisk.filter((f) => !galleryGroups.some((g) => g.folder === f)).map((folder) => ({ folder, title: folder, service: undefined }));
  return Promise.all([...listed, ...rest].map(async (g) => ({ ...g, projects: await groupProjects(g.folder) })));
};

// How many photographs wait behind each gallery folder (the service cards say so)
export const photoCounts = async (folders: string[]) =>
  Object.fromEntries(
    await Promise.all(folders.map(async (f) => [f, (await groupProjects(f)).reduce((n, p) => n + p.photos.length, 0)] as const))
  );
