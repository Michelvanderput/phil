import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export const reduceMotion =
  typeof matchMedia !== "undefined" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isCoarse =
  typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;

/** Regels die onder een masker omhoog schuiven zodra ze in beeld komen. */
export function revealLines(el, vars = {}) {
  return SplitText.create(el, {
    type: "lines",
    mask: "lines",
    autoSplit: true,
    onSplit: (self) =>
      gsap.from(self.lines, {
        yPercent: 110,
        duration: reduceMotion ? 0.01 : 1.1,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
        ...vars,
      }),
  });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };

/** Seconden -> mm:ss:ff (24 fps) */
export function timecode(sec) {
  const s = Math.max(0, sec), f = Math.floor((s % 1) * 24), ss = Math.floor(s % 60), m = Math.floor(s / 60);
  return [m, ss, f].map((n) => String(n).padStart(2, "0")).join(":");
}
