import { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger, timecode } from "../lib/gsap.js";
import { scrollTo } from "../lib/scroll.js";

const clips = [["Intro", "#top"], ["Work", "#werk"], ["Process", "#proces"], ["About", "#over"], ["Contact", "#contact"]];
const TOTAL = 180; // fictional film duration in seconds

/** Scroll-voortgang als montage-tijdlijn: clips per sectie, playhead en timecode. */
export default function Timeline() {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const starts = useRef([]);

  useGSAP(
    () => {
      const tcs = () => document.querySelectorAll("[data-tc]");
      const measure = () => {
        const y = scrollY;
        const tops = clips.map(([, id]) => {
          const el = document.querySelector(id);
          const sp = el?.closest(".pin-spacer") || el;
          return sp ? Math.round(sp.getBoundingClientRect().top + y) : 0;
        });
        tops[0] = 0;
        const total = document.documentElement.scrollHeight;
        starts.current = tops;
        root.current.querySelectorAll(".tl__clip").forEach((c, i) => {
          c.style.flexGrow = Math.max(0.08, ((tops[i + 1] ?? total) - tops[i]) / total);
        });
      };
      const update = (self) => {
        const p = self.progress;
        gsap.set(".tl__head", { left: `${p * 100}%` });
        const t = timecode(p * TOTAL);
        tcs().forEach((n) => (n.textContent = t));
        let a = 0;
        starts.current.forEach((s, i) => { if (self.scroll() >= s - 4) a = i; });
        setActive((prev) => (prev === a ? prev : a));
      };
      ScrollTrigger.addEventListener("refresh", measure);
      measure();
      const st = ScrollTrigger.create({ start: 0, end: "max", onUpdate: update, onRefresh: update });
      gsap.from(root.current, { yPercent: 160, opacity: 0, duration: 1, ease: "expo.out", delay: 3.4 });
      return () => ScrollTrigger.removeEventListener("refresh", measure);
    },
    { scope: root }
  );

  return (
    <nav className="tl" ref={root} aria-label="Timeline navigation">
      <div className="tl__track">
        {clips.map(([l, h], i) => (
          <a key={h} href={h} className={`tl__clip ${active === i ? "is-on" : ""}`} onClick={(e) => { e.preventDefault(); scrollTo(starts.current[i] ?? h); }}>
            <span>{l}</span>
          </a>
        ))}
        <i className="tl__head" />
      </div>
      <span className="tl__tc"><b data-tc>00:00:00</b><em> / {timecode(TOTAL).slice(0, 5)}</em></span>
    </nav>
  );
}
