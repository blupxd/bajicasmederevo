"use client";
import { useMemo } from "react";
import { photosCount, projectsCount } from "@/lib/format";
import Arrow from "./Arrow";
import { encodeSrc } from "./Photo";
import PhotoGrid, { type Tile } from "./PhotoGrid";
import Viewer, { type Shot, useViewer } from "./Viewer";
import { RevealText } from "@/components/Reveal";

type Project = { folder: string; title: string; photos: Tile[] };
type Group = { folder: string; title: string; service?: string; projects: Project[] };

// The archive: one section a kind of work (heritage first), one block a project, its photographs inside.
// The sections' ids are the folder names, so the old site's links (/galerija#<folder>) still land.
const Galerija = ({ groups }: { groups: Group[] }) => {
  // every photograph in one list, so the viewer steps through all projects in order
  const shots = useMemo<Shot[]>(
    () => groups.flatMap((g) => g.projects.flatMap((p) => p.photos.map((t) => ({ src: encodeSrc(t.src), project: p.title })))),
    [groups]
  );
  const viewer = useViewer(shots.length);
  const projects = groups.reduce((n, g) => n + g.projects.length, 0);
  let n = 0;

  return (
    <div className="pb-8 pt-[calc(var(--nav)+64px)] lg:pt-[calc(var(--nav)+96px)]">
      <div className="wrap">
        <div className="grid max-w-head gap-4">
          <h1><RevealText text="Galerija radova" onLoad /></h1>
          <p className="text-lead">
            {photosCount(shots.length)} sa {projectsCount(projects)}, po vrsti radova. Kliknite na fotografiju da je vidite u punoj veličini.
          </p>
        </div>
        <nav className="mt-8 grid border-b border-charcoal/15 sm:grid-cols-3 sm:gap-x-gutter sm:border-b-0" aria-label="Vrste radova">
          {groups.map((g) => (
            <a
              key={g.folder}
              className="group flex items-center justify-between gap-4 border-t border-charcoal/15 py-4 font-medium transition-colors hover:text-green-700 sm:border-b"
              href={`#${encodeURIComponent(g.folder)}`}
            >
              <span className="grid gap-0.5">
                {g.title}
                <span className="text-small font-normal text-stone-500">
                  {photosCount(g.projects.reduce((k, p) => k + p.photos.length, 0))}
                </span>
              </span>
              <Arrow />
            </a>
          ))}
        </nav>

        {groups.map((g) => (
          <section key={g.folder} id={g.folder} className="scroll-mt-nav pt-16 lg:pt-24" aria-label={g.title}>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 lg:mb-12">
              <h2 className="max-w-[22ch]"><RevealText text={g.title} /></h2>
              {g.service && (
                <a className="link group" href={`/usluge/${g.service}`}>
                  Šta obuhvata usluga
                  <Arrow />
                </a>
              )}
            </div>
            <div className="grid gap-12 lg:gap-16">
              {g.projects.map((p) => {
                const first = n;
                n += p.photos.length;
                return (
                  <article key={p.folder} id={p.folder} className="grid scroll-mt-nav gap-5">
                    <div className="flex items-baseline justify-between gap-4 border-t border-charcoal/15 pt-4">
                      <h3 className="text-card font-medium">{p.title}</h3>
                      <span className="flex-none text-small text-stone-500">{photosCount(p.photos.length)}</span>
                    </div>
                    <PhotoGrid tiles={p.photos} name={p.title} first={first} onOpen={viewer.setOpen} />
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <Viewer shots={shots} {...viewer} />
    </div>
  );
};

export default Galerija;
