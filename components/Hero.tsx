import { hero, heroAction, mainAction } from "@/constants";
import Arrow from "./Arrow";
import HeroPhoto from "./HeroPhoto";
import { Reveal, RevealText } from "./Reveal";

const [history, future] = hero.photos;

// The first screen. The slogan is the picture: two large lines across the whole width, the first from the left
// edge, the second out to the right one, each above its own half of the firm's work (the fortress tower under
// the first, a new epoxy floor under the second). The words and the two actions sit beside the tower.
// Under 1024 the lines stack on the left, the words follow, then the tower alone.
const Hero = () => (
  <section className="mt-nav pt-8 sm:pt-12 lg:pt-10" aria-labelledby="hero-h">
    <div className="wrap">
      <h1 id="hero-h" className="text-[clamp(34px,9.6vw,64px)] lg:text-[clamp(64px,8vw,120px)]">
        <span className="sr-only">{hero.name}: </span>
        {hero.titleLines.map((line, i) => (
          <span key={line} className={`block ${i ? "lg:text-right" : ""}`}>
            <RevealText text={line} onLoad delay={i * 0.14} stagger={0.07} />{" "}
          </span>
        ))}
      </h1>

      <div className="grid-12 mt-5 gap-y-8 sm:mt-7 lg:mt-8">
        <Reveal onLoad delay={0.4} className="col-span-12 flex flex-col lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <p className="max-w-[56ch] text-lead">{hero.lead}</p>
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
            delay={450}
            className="mt-10 hidden aspect-[16/9] lg:block"
          />
        </Reveal>
        <HeroPhoto
          photo={history.photo}
          caption={history.caption}
          sizes="(max-width: 1023px) 100vw, 56vw"
          priority
          bleed
          delay={250}
          imgClassName="object-[50%_30%] lg:object-[50%_22%]"
          className="col-span-12 aspect-[4/3] sm:aspect-[16/9] lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:aspect-auto lg:min-h-[480px]"
        />
      </div>
    </div>
  </section>
);

export default Hero;
