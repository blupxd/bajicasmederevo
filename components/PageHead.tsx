import type { ReactNode } from "react";
import Lines from "./Lines";
import { RevealText } from "./Reveal";

// The head of a plain page (usluge, reference, galerija), in the heroes' manner: the charcoal ground under the
// bar, the thin green lines, the name in the serif capitals, a short green rule, then the page's opening words
const PageHead = ({ id, title, children }: { id: string; title: string; children?: ReactNode }) => (
  <section className="on-dark relative overflow-hidden bg-charcoal pb-12 pt-[calc(var(--nav)+40px)] text-stone-50 sm:pb-16 lg:pb-20 lg:pt-[calc(var(--nav)+64px)]" aria-labelledby={id}>
    <Lines />
    <div className="wrap relative">
      <h1 id={id} className="uppercase">
        <RevealText text={title} onLoad />
      </h1>
      <span className="mt-6 block h-0.5 w-40 origin-left animate-draw-x bg-green-500 motion-reduce:animate-none sm:w-56 lg:mt-8 lg:w-72" aria-hidden="true" />
      {children && <div className="mt-8 grid max-w-[64ch] gap-5 text-stone-50/85 lg:mt-10">{children}</div>}
    </div>
  </section>
);

export default PageHead;
