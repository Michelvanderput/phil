import Lenis from "lenis";
import { gsap, ScrollTrigger, reduceMotion } from "./gsap.js";

let lenis = null;

/** Smooth scroll, gekoppeld aan de GSAP-ticker zodat ScrollTrigger synchroon blijft. */
export function initScroll() {
  if (lenis) return lenis;
  lenis = new Lenis({ lerp: reduceMotion ? 1 : 0.1, smoothWheel: !reduceMotion });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export const getScroll = () => lenis;
export const scrollTo = (target) =>
  lenis ? lenis.scrollTo(target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) }) : null;
