import { hero, heroAction, mainAction } from "@/constants";
import Arrow from "./Arrow";
import HeroPhoto from "./HeroPhoto";
import Lines from "./Lines";
import { Reveal, RevealText } from "./Reveal";

const [history, future] = hero.photos;

// The first screen, in the manner of the client's Instagram posts: the charcoal ground, the logo large, the
// slogan in the serif in capitals with its second half in the logo green, a short green rule, and the thin green
// construction lines at the edges. Under it, as before, the fortress tower on columns 1-7 and, beside it, the old
// site's paragraph, the two actions and a new epoxy floor going down: history under the first line, the future
// under the second. Under 1024: logo, slogan, words, actions, then the tower alone.
const Hero = () => (
  <section className="on-dark relative overflow-hidden bg-charcoal pb-12 pt-[calc(var(--nav)+28px)] text-stone-50 sm:pb-16 lg:pb-20 lg:pt-[calc(var(--nav)+40px)]" aria-labelledby="hero-h">
    <Lines />
    <div className="wrap relative">
      {/* the logo large, as on the posts: the bar's own small logo stays hidden until the page scrolls past it */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/logo-light.svg" alt="" width={432} height={220} className="h-[76px] w-auto animate-rise motion-reduce:animate-none sm:h-24 lg:h-[112px]" />

      <h1
        id="hero-h"
        className="mt-8 text-[clamp(30px,9.2vw,60px)] uppercase leading-[1.02] sm:mt-10 lg:mt-12 lg:text-[clamp(50px,5.5vw,84px)]"
      >
        <span className="sr-only">{hero.name}: </span>
        {hero.titleLines.map((line, i) => (
          <span key={line} className={`block ${i ? "text-green-500 lg:text-right" : ""}`}>
            <RevealText text={line} onLoad delay={0.15 + i * 0.14} stagger={0.07} />{" "}
          </span>
        ))}
      </h1>
      <span className="mt-6 block h-0.5 w-40 origin-left animate-draw-x bg-green-500 motion-reduce:animate-none sm:w-56 lg:mt-8 lg:w-72" aria-hidden="true" />

      <div className="grid-12 mt-8 gap-y-8 lg:mt-12">
        <Reveal onLoad delay={0.45} className="col-span-12 flex flex-col lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <p className="max-w-[56ch] text-lead text-stone-50/85">{hero.lead}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 lg:mt-7">
            <a className="btn btn-primary group max-sm:w-full" href={mainAction.href}>
              {heroAction}
              <Arrow />
            </a>
            <a className="btn btn-text max-sm:w-full" href={hero.more.href}>
              {hero.more.label}
            </a>
          </div>
          <HeroPhoto
            photo={future.photo}
            caption={future.caption}
            sizes="(min-width: 1024px) 40vw, 1px"
            delay={500}
            className="mt-10 hidden aspect-[16/9] lg:block"
          />
        </Reveal>
        <HeroPhoto
          photo={history.photo}
          caption={history.caption}
          sizes="(max-width: 1023px) 100vw, 56vw"
          priority
          bleed
          delay={300}
          imgClassName="object-[50%_30%] lg:object-[50%_22%]"
          className="col-span-12 aspect-[4/3] sm:aspect-[16/9] lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:aspect-auto lg:min-h-[480px]"
        />
      </div>
    </div>
  </section>
);

export default Hero;
