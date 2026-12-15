import type { Caption, Photo as PhotoData } from "@/constants";
import Arrow from "./Arrow";
import Photo from "./Photo";

type Props = {
  photo: PhotoData;
  caption?: Caption;
  sizes: string;
  className?: string; // the frame: its size, ratio and place in the grid
  imgClassName?: string;
  priority?: boolean;
  bleed?: boolean; // on a phone the frame runs to both screen edges
  delay?: number; // ms before the cover lifts
};

// A hero photograph in its own colours. On load a warm-white cover lifts off it from the foot up while the
// picture settles (CSS only, so the picture is painted from the first frame; off under "reduce motion").
// The notch in the lower left names the job and, when it has a link, leads to its photographs.
const HeroPhoto = ({ photo, caption, sizes, className = "", imgClassName, priority, bleed, delay = 0 }: Props) => {
  const wait = { animationDelay: `${delay}ms` };
  const pad = `flex min-h-11 items-center gap-3 py-2.5 pl-4 pr-5 ${bleed ? "max-sm:pl-gut" : ""}`;
  const words = caption && (
    <>
      <span className="size-3 flex-none bg-green-500" aria-hidden="true" />
      <span>
        <span className="font-medium">{caption.name}</span>
        {caption.work && `, ${caption.work}`}
      </span>
    </>
  );
  return (
    <figure className={`relative overflow-hidden bg-stone-100 ${bleed ? "max-sm:-mx-gut" : ""} ${className}`}>
      <div className="absolute inset-0 animate-settle motion-reduce:animate-none" style={wait}>
        <Photo photo={photo} sizes={sizes} priority={priority} quality={85} className={imgClassName} />
      </div>
      {caption && (
        <figcaption className="absolute bottom-0 left-0 max-w-full bg-stone-50 text-small">
          {caption.href ? (
            <a className={`group ${pad}`} href={caption.href}>
              {words}
              <Arrow size={16} />
            </a>
          ) : (
            <span className={pad}>{words}</span>
          )}
        </figcaption>
      )}
      <span className="pointer-events-none absolute inset-0 origin-top animate-curtain bg-stone-50 motion-reduce:hidden" style={wait} aria-hidden="true" />
    </figure>
  );
};

export default HeroPhoto;
