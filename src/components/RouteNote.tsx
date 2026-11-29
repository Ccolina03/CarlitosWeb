import { useEffect, useRef } from "react";
import { cities, landPath } from "../data/americas";

const route = cities.map((city, index) => `${index === 0 ? "M" : "L"} ${city.x} ${city.y}`).join(" ");

const labelPos = (city: (typeof cities)[number]) => {
  if (city.name === "Vancouver") return { x: city.x - 22, y: city.y - 34, anchor: "end" as const };
  if (city.name === "Calgary") return { x: city.x, y: city.y + 168, anchor: "middle" as const };
  if (city.name === "Toronto") return { x: city.x + 18, y: city.y + 8, anchor: "start" as const };
  if (city.name === "Lima") return { x: city.x, y: city.y + 52, anchor: "middle" as const };
  return { x: city.x, y: city.y - 36, anchor: "middle" as const };
};

const RouteNote = () => {
  const rootRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const path = pathRef.current;
    const dot = dotRef.current;
    if (!root || !path || !dot) return;

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;

    const place = (progress: number) => {
      const point = path.getPointAtLength(length * progress);
      dot.setAttribute("cx", String(point.x));
      dot.setAttribute("cy", String(point.y));
      path.style.strokeDashoffset = String(length * (1 - progress));
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      place(1);
      return;
    }

    place(0);
    let frame = 0;
    let started = false;

    const run = (start: number) => {
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / 2800);
        place(progress);
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          run(performance.now());
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={rootRef} aria-label="Lived and worked" className="scroll-mt-24">
      <p className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-mist">Lived and worked</p>
      <div className="card mx-auto mt-4 w-full max-w-xl px-3 py-4 sm:px-5 sm:py-5">
        <svg
          viewBox="-140 -80 1280 1500"
          className="h-auto w-full"
          role="img"
          aria-label="Lima, Edmonton, Calgary, Toronto, and Vancouver"
        >
          <path d={landPath} fill="#1b242e" stroke="#8b98a6" strokeWidth="1.35" strokeLinejoin="round" fillRule="evenodd" />
          <path
            ref={pathRef}
            d={route}
            fill="none"
            stroke="#93C572"
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {cities.map((city) => {
            const label = labelPos(city);
            return (
              <g key={city.name}>
                <circle cx={city.x} cy={city.y} r="5.5" fill="#0e1115" stroke="#93C572" strokeWidth="2" />
                <text
                  x={label.x}
                  y={label.y}
                  textAnchor={label.anchor}
                  fill="#d5dbe2"
                  fontSize="46"
                  fontFamily="IBM Plex Mono, ui-monospace, monospace"
                >
                  {city.name}
                </text>
              </g>
            );
          })}
          <circle ref={dotRef} r="6.5" fill="#93C572" />
        </svg>
      </div>
    </section>
  );
};

export default RouteNote;
