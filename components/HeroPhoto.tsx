"use client";
import type { Caption, Photo as PhotoData } from "@/constants";
import Arrow from "./Arrow";
import Photo from "./Photo";
import { useTurn } from "./Rotator";

type Slide = { photo: PhotoData; caption?: Caption };

type Props = {
  photo: PhotoData;
  caption?: Caption;
  more?: Slide[]; // further photographs: the frame turns through them, the notch naming each
  sizes: string;
  className?: string; // the frame: its size, ratio and place in the grid
  imgClassName?: string;
  priority?: boolean;
  bleed?: boolean; // on a phone the frame runs to both screen edges
  delay?: number; // ms before the cover lifts
};

// A hero photograph in its own colours, on the charcoal ground of the heroes. On load a charcoal cover lifts off
// it from the foot up while the picture settles (CSS only, so the picture is painted from the first frame; off
// under "reduce motion"). The notch in the lower left, cut in the ground's charcoal, names the job and, when it
// has a link, leads to its photographs. With `more`, the photographs follow one another every 6 seconds.
const HeroPhoto = ({ photo, caption, more = [], sizes, className = "", imgClassName = "", priority, bleed, delay = 0 }: Props) => {
  const slides: Slide[] = [{ photo, caption }, ...more];
  const i = useTurn(slides.length, 6000, 2000);
  const shown = slides[i].caption;
  const wait = { animationDelay: `${delay}ms` };
  const pad = `flex min-h-11 items-center gap-3 py-2.5 pl-4 pr-5 ${bleed ? "max-sm:pl-gut" : ""}`;
  const words = shown && (
    <>
      <span className="size-3 flex-none bg-green-500" aria-hidden="true" />
      <span>
        <span className="font-medium">{shown.name}</span>
        {shown.work && `, ${shown.work}`}
      </span>
    </>
  );
  return (
    <figure className={`relative overflow-hidden bg-charcoal-700 ${bleed ? "max-sm:-mx-gut" : ""} ${className}`}>
      <div className="absolute inset-0 animate-settle motion-reduce:animate-none" style={wait}>
        {slides.map((s, n) => (
          <Photo
            key={s.photo.src}
            photo={s.photo}
            sizes={sizes}
            priority={priority && n === 0}
            quality={85}
            className={`transition-opacity duration-1000 ease-out motion-reduce:transition-none ${n === i ? "opacity-100" : "opacity-0"} ${imgClassName}`}
          />
        ))}
      </div>
      {shown && (
        <figcaption className="absolute bottom-0 left-0 max-w-full bg-charcoal text-small text-stone-50">
          {shown.href ? (
            <a className={`group ${pad}`} href={shown.href}>
              {words}
              <Arrow size={16} />
            </a>
          ) : (
            <span className={pad}>{words}</span>
          )}
        </figcaption>
      )}
      <span className="pointer-events-none absolute inset-0 origin-top animate-curtain bg-charcoal motion-reduce:hidden" style={wait} aria-hidden="true" />
    </figure>
  );
};

export default HeroPhoto;
