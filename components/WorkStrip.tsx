"use client";
import { useState } from "react";
import { Pause, Play } from "@phosphor-icons/react/dist/ssr";
import { strip } from "@/constants";
import Arrow from "./Arrow";
import Photo from "./Photo";
import { RevealText } from "./Reveal";

// The old site's moving row of photographs, back on the home page as the client asked: real jobs drifting slowly
// to the left, the row twice so it loops without a seam. It stops under the pointer, on the pause button, and
// stands still (a row to scroll by hand) under "reduce motion".
const WorkStrip = () => {
  const [paused, setPaused] = useState(false);
  const tile = (key: string, hidden?: boolean) =>
    strip.map((p) => (
      // the space after each tile is its own padding, so the second row starts exactly one row's width on
      <li key={`${key}-${p.src}`} className={`flex-none pr-3 sm:pr-4 ${hidden ? "motion-reduce:hidden" : ""}`} aria-hidden={hidden || undefined}>
        <div className="relative h-[220px] w-[293px] overflow-hidden bg-stone-100 sm:h-[280px] sm:w-[373px]">
          <Photo photo={hidden ? { ...p, alt: "" } : p} sizes="373px" />
        </div>
      </li>
    ));
  return (
    <section className="pb-16 sm:pb-20 lg:pb-24" aria-labelledby="radovi-h">
      <div className="wrap mb-head flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <h2 id="radovi-h"><RevealText text="Slike naših radova" /></h2>
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="grid size-11 place-items-center border border-charcoal/30 transition-colors hover:border-charcoal motion-reduce:hidden"
            onClick={() => setPaused((v) => !v)}
            aria-pressed={paused}
          >
            {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
            <span className="sr-only">{paused ? "Pokrenite traku sa slikama" : "Zaustavite traku sa slikama"}</span>
          </button>
          <a className="link group" href="/galerija">
            Cela galerija
            <Arrow />
          </a>
        </div>
      </div>
      <div className="group/strip overflow-hidden motion-reduce:overflow-x-auto">
        <ul
          className={`flex w-max animate-strip motion-reduce:pl-gut group-hover/strip:[animation-play-state:paused] motion-reduce:animate-none ${
            paused ? "[animation-play-state:paused]" : ""
          }`}
        >
          {tile("a")}
          {tile("b", true)}
        </ul>
      </div>
    </section>
  );
};

export default WorkStrip;
