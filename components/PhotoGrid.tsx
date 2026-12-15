"use client";
import Image from "next/image";
import { encodeSrc, zoom } from "./Photo";

export type Tile = { src: string; w: number; h: number };

type Props = {
  tiles: Tile[];
  name: string; // the project, for the alt text and the button's name
  first: number; // this grid's first photograph in the viewer's list
  onOpen: (i: number) => void;
};

// A project's photographs in columns, each at its own proportions: a church tower stays whole, a wide site
// photograph stays wide. Two columns on a phone, three from 1024. Every photograph opens the viewer.
const PhotoGrid = ({ tiles, name, first, onOpen }: Props) => (
  <div className="columns-2 gap-gutter lg:columns-3">
    {tiles.map((t, k) => (
      <button
        key={t.src}
        className="group relative mb-gutter block w-full cursor-zoom-in break-inside-avoid overflow-hidden bg-stone-100"
        style={{ aspectRatio: `${t.w} / ${t.h}` }}
        type="button"
        onClick={() => onOpen(first + k)}
        aria-label={`Uvećajte fotografiju ${k + 1}: ${name}`}
      >
        <Image
          src={encodeSrc(t.src)}
          alt={`${name}, fotografija ${k + 1}`}
          fill
          sizes="(max-width: 1023px) 50vw, 420px"
          className={`object-cover ${zoom}`}
          data-source="client"
          data-subject={name}
        />
      </button>
    ))}
  </div>
);

export default PhotoGrid;
