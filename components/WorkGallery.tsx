"use client";
import { useMemo } from "react";
import { photosCount } from "@/lib/format";
import { encodeSrc } from "./Photo";
import PhotoGrid, { type Tile } from "./PhotoGrid";
import Viewer, { type Shot, useViewer } from "./Viewer";

type Project = { folder: string; title: string; photos: Tile[] };

// A service's work, project by project: the project's name and count, then its photographs at their own
// proportions; every photograph opens the viewer, which steps through all of them
const WorkGallery = ({ projects }: { projects: Project[] }) => {
  const shots = useMemo<Shot[]>(
    () => projects.flatMap((p) => p.photos.map((t) => ({ src: encodeSrc(t.src), project: p.title }))),
    [projects]
  );
  const viewer = useViewer(shots.length);
  let n = 0;

  return (
    <>
      <div className="grid gap-12 lg:gap-16">
        {projects.map((p) => {
          const first = n;
          n += p.photos.length;
          return (
            <article key={p.folder} className="grid gap-5">
              {/* one folder alone (the floors) needs no name of its own: the section's heading says it */}
              {projects.length > 1 && (
                <div className="flex items-baseline justify-between gap-4 border-t border-charcoal/15 pt-4">
                  <h3 className="text-card font-medium">{p.title}</h3>
                  <span className="flex-none text-small text-stone-500">{photosCount(p.photos.length)}</span>
                </div>
              )}
              <PhotoGrid tiles={p.photos} name={p.title} first={first} onOpen={viewer.setOpen} />
            </article>
          );
        })}
      </div>
      <Viewer shots={shots} {...viewer} />
    </>
  );
};

export default WorkGallery;
