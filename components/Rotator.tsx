"use client";
import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Photo as PhotoData } from "@/constants";
import Photo from "./Photo";

// The index of the photograph on show: it moves on every `every` ms, starting after `offset` ms, and stands still
// under "reduce motion" or while the tab is hidden
export const useTurn = (count: number, every = 5000, offset = 0) => {
  const [i, setI] = useState(0);
  const still = useReducedMotion();
  useEffect(() => {
    if (count < 2 || still) return;
    let timer: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      timer = setInterval(() => !document.hidden && setI((n) => (n + 1) % count), every);
    }, offset);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [count, every, offset, still]);
  return i;
};

type Props = {
  photos: PhotoData[];
  sizes: string;
  className?: string; // on each picture
  quality?: number;
  priority?: boolean;
  every?: number;
  offset?: number;
};

// Several photographs in one frame, one after another, each fading over the last (the frame is `relative`).
// Only the first is loaded eagerly; the rest load when their turn nears.
const Rotator = ({ photos, sizes, className = "", quality, priority, every, offset }: Props) => {
  const i = useTurn(photos.length, every, offset);
  return (
    <>
      {/* each picture in its own layer, so the fade and the picture's own hover zoom do not share a transition */}
      {photos.map((p, n) => (
        <div
          key={p.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out motion-reduce:transition-none ${n === i ? "opacity-100" : "opacity-0"}`}
        >
          <Photo photo={p} sizes={sizes} quality={quality} priority={priority && n === 0} className={className} />
        </div>
      ))}
    </>
  );
};

export default Rotator;
