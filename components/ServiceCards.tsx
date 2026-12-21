import { type Service, serviceHref } from "@/constants/services";
import { photosCount } from "@/lib/format";
import Arrow from "./Arrow";
import { zoom } from "./Photo";
import Rotator from "./Rotator";

type Props = {
  items: Service[];
  counts: Record<string, number>; // photographs behind each service's gallery folder
  heading?: "h2" | "h3";
};

// A service as a folder: its photograph, its full name (the card's one link, covering the card), one line on
// what is inside, and the words that say the card opens. Three across from 1024; two (the "other services") side
// by side. On a phone each folder is one row, a small photograph beside the words, so all of them fit one screen.
const ServiceCards = ({ items, counts, heading: Heading = "h3" }: Props) => {
  const pair = items.length === 2;
  return (
    <div className="grid-12 gap-y-0 max-sm:border-b max-sm:border-charcoal/15 sm:gap-y-12">
      {items.map((s) => (
        <article
          key={s.slug}
          className={`group relative col-span-12 grid grid-cols-[104px_1fr] items-start gap-x-4 border-t border-charcoal/15 py-5 sm:col-span-6 sm:grid-cols-1 sm:content-start sm:gap-5 sm:border-t-0 sm:py-0 ${
            pair ? "" : "sm:last:col-span-12 lg:col-span-4 lg:last:col-span-4"
          }`}
        >
          <div
            className={`relative aspect-[4/5] overflow-hidden bg-stone-100 sm:aspect-[4/3] ${
              pair ? "lg:aspect-[3/2]" : "sm:group-last:aspect-[21/9] lg:aspect-[4/5] lg:group-last:aspect-[4/5]"
            }`}
          >
            {/* a folder with more photographs (the floors) turns through them */}
            <Rotator
              photos={[s.cardPhoto, ...(s.cardMore ?? [])]}
              sizes={pair ? "(max-width: 639px) 104px, (max-width: 1023px) 50vw, 640px" : "(max-width: 639px) 104px, (max-width: 1023px) 100vw, 420px"}
              quality={85}
              className={zoom}
              every={4500}
            />
          </div>
          <div className="grid gap-1.5 sm:gap-2">
            <Heading className="text-card font-medium sm:text-h3 sm:font-normal">
              <a className="card-link" href={serviceHref(s)}>
                {s.title}
              </a>
            </Heading>
            <p className="max-w-[44ch] text-small text-charcoal-600 sm:text-body">{s.short}</p>
            <span className="link mt-1 justify-self-start text-small sm:mt-2 sm:text-body" aria-hidden="true">
              <span className="sm:hidden">Opis i {photosCount(counts[s.gallery] ?? 0)}</span>
              <span className="max-sm:hidden">Opis usluge i {photosCount(counts[s.gallery] ?? 0)}</span>
              <Arrow />
            </span>
          </div>
        </article>
      ))}
    </div>
  );
};

export default ServiceCards;
