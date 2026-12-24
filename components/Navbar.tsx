"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { CaretDown, Equals, Phone, X } from "@phosphor-icons/react/dist/ssr";
import { contact, navAction, phones } from "@/constants";
import { serviceHref, services } from "@/constants/services";
import Arrow from "./Arrow";
import Photo, { zoom } from "./Photo";

// A word in the bar: a 2px green line draws under it from the left on hover and focus, and stays under the current page
const barLink =
  "relative inline-flex h-11 items-center gap-1 whitespace-nowrap px-3 text-[15px] font-medium " +
  "after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-right after:scale-x-0 after:bg-green-500 " +
  "after:transition-transform after:ease-out hover:after:origin-left hover:after:scale-x-100 " +
  "focus-visible:after:origin-left focus-visible:after:scale-x-100 aria-[current=page]:after:scale-x-100";

// A word in the phone sheet
const sheetLink =
  "flex flex-1 items-baseline gap-4 py-3.5 font-serif text-[clamp(28px,7vw,44px)] font-semibold leading-none aria-[current=page]:text-green-500";

// The sheet's items come in one after another once the sheet has opened, and leave together
const enter = (i: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0.7, 0.2, 1], delay: 0.18 + i * 0.05 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
});

// A slim charcoal bar (the ground of the heroes and of the client's posts): the small logo left, the words in the middle, the phone and the main action right. The bar slides
// away while the page scrolls down and comes back on the first scroll up; a green line under it fills with the
// reading position. "Usluge" opens a panel: the three services in large type, and the photograph of the one
// under the pointer. Under 1024 a labelled menu button opens a charcoal sheet over the page.
type Props = {
  base?: "" | "/"; // "" on the home page (its links scroll), "/" elsewhere
  page?: "usluge" | "galerija" | "reference";
  action?: string; // where "Kontakt" and the main button go: the page's own contact section, else the home page's
  heroLogo?: boolean; // the page's hero shows the logo large (home): the bar's small one waits until it scrolls away
};

const Navbar = ({ base = "", page, action = "#kontakt", heroLogo }: Props) => {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [atTop, setAtTop] = useState(true); // still within the hero's logo
  const [preview, setPreview] = useState(0); // the service whose photograph the panel shows
  const progress = useRef<HTMLDivElement>(null);

  const links = [
    { label: "Galerija", href: "/galerija", current: page === "galerija" },
    { label: "Reference", href: "/reference", current: page === "reference" },
    { label: "O nama", href: `${base}#o-nama` },
    { label: "Kontakt", href: action },
  ];

  // hide on the way down (past the first 120px), show on the way up; one frame per scroll burst
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (Math.abs(y - last) > 8) {
        setHidden(y > last && y > 120);
        last = y;
      }
      if (y < 120) setHidden(false);
      setAtTop(y < 160);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current?.style.setProperty("transform", `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onWide = () => window.innerWidth >= 1024 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onWide);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onWide);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-nav border-b transition-[transform,background-color,border-color] duration-300 ease-out
        focus-within:translate-y-0 motion-reduce:transition-none
        bg-charcoal text-stone-50 ${open || (heroLogo && atTop) ? "border-transparent" : "border-stone-50/10"}
        ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div className="wrap flex h-full items-center gap-6">
          <a
            className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)] focus:z-[60] focus:inline-flex focus:h-10 focus:w-auto focus:items-center focus:bg-green-500 focus:px-4 focus:text-charcoal focus:[clip-path:none]"
            href="#top"
          >
            Preskočite na sadržaj
          </a>

          <a className="flex-none" href={base ? "/" : "#top"} aria-label="Bajica Smederevo, početna" onClick={close}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/logo-horizontal-light.svg"
              alt="Bajica Smederevo"
              width={254}
              height={40}
              className={`h-[26px] w-auto transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none lg:h-7 xl:h-[30px] ${
                heroLogo && atTop && !open ? "-translate-y-1 opacity-0" : "opacity-100"
              }`}
            />
          </a>

          {/* the bar's words, from 1024 up */}
          <nav className="mx-auto hidden h-full items-center lg:flex" aria-label="Glavni meni">
            <div className="group/usluge flex h-full items-center">
              <a className={barLink} href="/usluge" aria-current={page === "usluge" ? "page" : undefined}>
                Usluge
                <CaretDown
                  size={14}
                  className="opacity-60 transition-transform group-hover/usluge:rotate-180 group-focus-within/usluge:rotate-180"
                  aria-hidden="true"
                />
              </a>
              {/* the services panel: opens after 150ms of hover intent, or on keyboard focus. The three services
                  in large type on columns 1-7; on columns 8-12 the photograph of the one under the pointer */}
              <div
                className="invisible absolute inset-x-0 top-full -translate-y-1.5 border-b border-t border-stone-50/10 bg-charcoal pb-10 pt-8 opacity-0
                transition-[opacity,transform,visibility] duration-150 ease-out
                group-focus-within/usluge:visible group-focus-within/usluge:translate-y-0 group-focus-within/usluge:opacity-100
                group-hover/usluge:visible group-hover/usluge:translate-y-0 group-hover/usluge:opacity-100 group-hover/usluge:delay-150"
              >
                <div className="wrap grid-12">
                  <div className="col-span-7 flex flex-col">
                    <ul className="border-t border-stone-50/15">
                      {services.map((s, i) => (
                        <li key={s.slug} className="border-b border-stone-50/15">
                          <a
                            className="group flex items-center gap-6 py-5 outline-offset-[-2px]"
                            href={serviceHref(s)}
                            onMouseEnter={() => setPreview(i)}
                            onFocus={() => setPreview(i)}
                          >
                            <span className="grid gap-1.5">
                              <span className="font-serif text-[clamp(24px,2.1vw,31px)] font-semibold leading-[1.15] transition-colors group-hover:text-green-500 group-focus-visible:text-green-500">
                                {s.title}
                              </span>
                              <span className="text-small text-stone-50/75">{s.short}</span>
                            </span>
                            <span className="ml-auto flex-none"><Arrow size={20} /></span>
                          </a>
                        </li>
                      ))}
                    </ul>
                    <a className="link group mt-auto self-start pt-6 text-green-300 decoration-green-300/40" href="/usluge">
                      Pregled svih usluga
                      <Arrow />
                    </a>
                  </div>
                  <div className="relative col-span-5 min-h-[300px] overflow-hidden bg-charcoal-700">
                    {services.map((s, i) => (
                      <Photo
                        key={s.slug}
                        photo={s.navPhoto ?? s.cardPhoto}
                        sizes="(min-width: 1024px) 40vw, 1px"
                        className={`transition-opacity duration-300 ease-out motion-reduce:transition-none ${i === preview ? "opacity-100" : "opacity-0"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {links.map((l) => (
              <a key={l.label} className={barLink} href={l.href} aria-current={l.current ? "page" : undefined}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto hidden items-center gap-4 lg:flex">
            <a className={`${barLink} gap-2 px-2 tabular-nums after:inset-x-2 max-xl:hidden`} href={contact.phoneHref}>
              <Phone size={16} className="text-green-500" aria-hidden="true" />
              {contact.phone}
            </a>
            <a className="btn btn-primary h-10 px-5 text-[15px]" href={action}>
              {navAction}
            </a>
          </div>

          {/* the menu button, with its word: Phosphor's list, a cross while the sheet is open */}
          <button
            className="-mr-2 ml-auto flex h-11 flex-none items-center gap-2 px-2 font-medium lg:hidden"
            type="button"
            aria-expanded={open}
            aria-controls="nav-sheet"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Equals size={24} aria-hidden="true" />}
            {open ? "Zatvori" : "Meni"}
          </button>
        </div>

        {/* the reading position: a 2px logo-green line under the bar */}
        <div
          ref={progress}
          className={`absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-green-500 ${open ? "opacity-0" : ""}`}
          aria-hidden="true"
        />
      </header>

      {/* the phone and tablet sheet: it unrolls from under the bar like a blind, the words come in one by one.
          It mounts on open and unmounts after its exit, so a closed sheet adds no links to the page. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="nav-sheet"
            className="fixed inset-x-0 bottom-0 top-nav z-40 flex flex-col overflow-y-auto bg-charcoal text-stone-50 lg:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.5, ease: [0.7, 0, 0.2, 1] } }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.35, ease: [0.7, 0, 0.2, 1] } }}
          >
            <nav className="wrap flex-1 pt-4" aria-label="Glavni meni">
              <ol>
                <motion.li {...enter(0)} className="border-b border-stone-50/15">
                  <a className={sheetLink} href={base ? "/" : "#top"} onClick={close}>
                    <span className="w-6 text-label tracking-normal text-green-500">01</span>
                    Početna
                  </a>
                </motion.li>
                <motion.li {...enter(1)}>
                  <div className="flex items-center border-b border-stone-50/15">
                    <a className={sheetLink} href="/usluge" aria-current={page === "usluge" ? "page" : undefined} onClick={close}>
                      <span className="w-6 text-label tracking-normal text-green-500">02</span>
                      Usluge
                    </a>
                    <button
                      className="grid size-11 place-items-center border border-stone-50/30"
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-label={servicesOpen ? "Sakrijte usluge" : "Prikažite tri usluge"}
                      onClick={() => setServicesOpen((s) => !s)}
                    >
                      <CaretDown
                        size={18}
                        className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  {/* the three services with their photographs, opening in place */}
                  <AnimatePresence initial={false}>
                    {servicesOpen && (
                      <motion.ul
                        className="overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1, transition: { duration: 0.35, ease: [0.2, 0.7, 0.2, 1] } }}
                        exit={{ height: 0, opacity: 0, transition: { duration: 0.25 } }}
                      >
                        {services.map((s) => (
                          <li key={s.slug}>
                            <a
                              className="group flex items-center gap-4 border-b border-stone-50/10 py-3 pl-10"
                              href={serviceHref(s)}
                              onClick={close}
                            >
                              <span className="relative size-14 flex-none overflow-hidden bg-charcoal-700">
                                <Photo photo={s.navPhoto ?? s.cardPhoto} sizes="112px" className={zoom} />
                              </span>
                              <span className="grid">
                                <span className="font-medium">{s.title}</span>
                                <span className="text-small text-stone-300">{s.short}</span>
                              </span>
                            </a>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </motion.li>
                {links.map((l, i) => (
                  <motion.li key={l.label} {...enter(i + 2)} className="border-b border-stone-50/15">
                    <a className={sheetLink} href={l.href} aria-current={l.current ? "page" : undefined} onClick={close}>
                      <span className="w-6 text-label tracking-normal text-green-500">{String(i + 3).padStart(2, "0")}</span>
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </ol>
            </nav>

            <motion.div {...enter(links.length + 2)}>
              <div className="wrap grid gap-5 pb-8 pt-8">
                <dl className="grid gap-4 sm:grid-cols-2 sm:gap-gutter">
                  <div className="grid gap-1">
                    <dt className="text-small text-stone-300">Telefon</dt>
                    {phones.map((p) => (
                      <dd key={p.href}>
                        <a className="inline-flex h-9 items-center text-lead font-medium tabular-nums" href={p.href}>
                          {p.label}
                        </a>
                      </dd>
                    ))}
                  </div>
                  <div className="grid content-start gap-1">
                    <dt className="text-small text-stone-300">E-pošta</dt>
                    <dd>
                      <a className="inline-flex h-9 items-center text-lead font-medium" href={`mailto:${contact.email}`}>
                        {contact.email}
                      </a>
                    </dd>
                  </div>
                </dl>
                <a className="btn btn-primary group w-full" href={action} onClick={close}>
                  {navAction}
                  <Arrow />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
