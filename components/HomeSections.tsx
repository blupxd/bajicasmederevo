import { about, servicesIntro, steps } from "@/constants";
import { references, referenceHref } from "@/constants/references";
import { services } from "@/constants/services";
import Arrow from "./Arrow";
import Photo from "./Photo";
import { RevealText } from "./Reveal";
import ServiceCards from "./ServiceCards";

// The way into the services: no service copy on the home page, only the three folders
export const ServicesTeaser = ({ counts }: { counts: Record<string, number> }) => (
  <section className="section scroll-mt-nav" id={servicesIntro.id} aria-labelledby="usluge-h">
    <div className="wrap">
      <div className="mb-head flex flex-wrap items-end justify-between gap-6">
        <div className="grid max-w-head gap-4">
          <h2 id="usluge-h"><RevealText text={servicesIntro.title} /></h2>
          <p className="max-w-[60ch] text-lead">{servicesIntro.lead}</p>
        </div>
        <a className="link group" href="/usluge">
          Sve o uslugama
          <Arrow />
        </a>
      </div>
      <ServiceCards items={services} counts={counts} />
    </div>
  </section>
);

// The deep-green band: the firm in the old site's words, its quote, the crew on the chapel scaffold, the three figures
export const About = () => (
  <section className="section on-dark scroll-mt-nav bg-green-900 text-stone-50" id={about.id} aria-labelledby="o-nama-h">
    <div className="wrap grid-12">
      <div className="col-span-12 lg:col-span-6">
        <div className="section-head">
          <p className="label">{about.label}</p>
          <h2 id="o-nama-h"><RevealText text={about.title} /></h2>
          <p>{about.lead}</p>
        </div>
        <p className="-mt-4 max-w-[60ch] text-stone-50/85">{about.more}</p>
        <blockquote className="mt-10 max-w-[44ch] border-l-2 border-green-500 pl-6 text-h3">{about.quote}</blockquote>
      </div>
      <div className="relative col-span-12 mt-6 aspect-[4/3] overflow-hidden bg-green-800 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:aspect-auto lg:min-h-[560px]">
        <Photo photo={about.photo} sizes="(max-width: 1023px) 100vw, 42vw" quality={85} />
      </div>
      {/* the firm's three figures, where the old site had them: a ledger of rows on a phone, three columns from 640 */}
      <dl className="col-span-12 mt-4 grid border-t border-stone-50/20 sm:mt-8 sm:grid-cols-3 sm:gap-x-gutter lg:mt-10">
        {about.facts.map((f) => (
          <div key={f.label} className="flex items-baseline justify-between gap-4 border-b border-stone-50/20 py-4 sm:block sm:border-b-0 sm:pb-0 sm:pt-5">
            <dt className="text-small text-stone-300">{f.label}</dt>
            <dd className="text-h3 sm:mt-1">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

// The first references by name and work; the whole list has its own page
const SHOWN = 8;
export const ReferencesTeaser = () => (
  <section className="section scroll-mt-nav" id="reference" aria-labelledby="reference-h">
    <div className="wrap grid-12">
      <div className="col-span-12 lg:col-span-4">
        <div className="section-head">
          <h2 id="reference-h"><RevealText text="Reference" /></h2>
          <p>Objekti na kojima smo radili, od spomenika kulture do industrijskih pogona.</p>
        </div>
        <a className="link group" href="/reference">
          Sve reference ({references.length})
          <Arrow />
        </a>
      </div>
      <ol className="col-span-12 mt-4 grid border-b border-charcoal/10 sm:grid-cols-2 sm:gap-x-gutter lg:col-span-7 lg:col-start-6 lg:mt-0">
        {references.slice(0, SHOWN).map((r) => {
          const href = referenceHref(r);
          return (
            <li key={r.name} className="relative grid gap-0.5 border-t border-charcoal/10 py-4">
              {href ? (
                <a className="card-link font-medium underline decoration-transparent underline-offset-4 transition-colors hover:decoration-green-600" href={href}>
                  {r.name}
                </a>
              ) : (
                <span className="font-medium">{r.name}</span>
              )}
              <span className="text-small text-charcoal-600">{r.work}</span>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);

// Three steps: a card each, the step's picture under its words
export const Steps = () => (
  <section className="section scroll-mt-nav bg-stone-100" id={steps.id} aria-labelledby="postupak-h">
    <div className="wrap">
      <div className="section-head">
        <h2 id="postupak-h"><RevealText text={steps.title} /></h2>
      </div>
      <ol className="grid-12 gap-y-10">
        {steps.items.map((s, i) => (
          <li key={s.title} className="col-span-12 flex flex-col gap-2 border-t-2 border-charcoal pt-5 lg:col-span-4">
            <span className="text-h3 tabular-nums text-green-700" aria-hidden="true">
              {i + 1}
            </span>
            <h3 className="text-card font-medium">{s.title}</h3>
            <p className="max-w-[52ch] text-charcoal-600">{s.text}</p>
            {s.photo && (
              <div className="relative mt-4 aspect-[16/10] overflow-hidden bg-stone-50 sm:aspect-[21/9] lg:mt-auto lg:aspect-[4/3]">
                <Photo photo={s.photo} sizes="(max-width: 1023px) 100vw, 420px" />
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  </section>
);
