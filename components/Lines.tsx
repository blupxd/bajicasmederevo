// The thin green construction lines of the client's Instagram posts: one comes in from the right edge at the top
// and drops, two come in from the left edge lower down. They draw themselves once on load (off under "reduce
// motion") and sit behind the words.
const line = "fill-none stroke-green-500 [stroke-dasharray:1] animate-draw motion-reduce:animate-none";

const Lines = ({ className = "" }: { className?: string }) => (
  <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
    <svg className="absolute right-0 top-[calc(var(--nav)+8px)] h-[260px] w-[150px] opacity-60 sm:w-[220px] lg:h-[200px] lg:w-[300px]" viewBox="0 0 300 360" preserveAspectRatio="none">
      <path className={line} d="M300 6 L170 70 L170 360" pathLength={1} vectorEffect="non-scaling-stroke" style={{ animationDelay: "500ms" }} />
    </svg>
    <svg className="absolute bottom-[12%] left-0 h-[300px] w-[90px] opacity-45 sm:w-[140px] lg:bottom-[18%] lg:h-[420px] lg:w-[180px]" viewBox="0 0 180 420" preserveAspectRatio="none">
      <path className={line} d="M0 40 L110 110 L110 420" pathLength={1} vectorEffect="non-scaling-stroke" style={{ animationDelay: "700ms" }} />
      <path className={line} d="M0 110 L60 150 L60 420" pathLength={1} vectorEffect="non-scaling-stroke" style={{ animationDelay: "850ms" }} />
    </svg>
  </div>
);

export default Lines;
