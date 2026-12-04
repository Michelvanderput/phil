import { useMemo, useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, reduceMotion } from "../lib/gsap.js";
import { waveTexture } from "../lib/texture.js";

// alle golven versnellen mee met de scrollsnelheid
const tweens = new Set();
const proxy = { ts: 1 };
let hooked = false;
const apply = () => tweens.forEach((t) => t.timeScale(proxy.ts));
function hook() {
  if (hooked) return;
  hooked = true;
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: (s) => {
      const v = Math.abs(s.getVelocity());
      gsap.to(proxy, { ts: 1 + Math.min(v / 350, 7), duration: 0.3, overwrite: true, onUpdate: apply,
        onComplete: () => gsap.to(proxy, { ts: 1, duration: 1.4, onUpdate: apply }) });
    },
  });
}

/** Lagen korrelgolven die zijwaarts driften (parallax) en zachtjes deinen. */
export default function Waves({ layers, className = "", W = 720, H = 405 }) {
  const root = useRef(null);
  const urls = useMemo(() => layers.map((l) => waveTexture({ W, H, ...l })), []); // eslint-disable-line

  useGSAP(
    () => {
      hook();
      const made = [];
      gsap.utils.toArray(".wave", root.current).forEach((el, i) => {
        const l = layers[i];
        if (reduceMotion) return;
        const dir = l.dir ?? (i % 2 ? 1 : -1);
        const tw = gsap.fromTo(el, { xPercent: dir < 0 ? 0 : -50 }, { xPercent: dir < 0 ? -50 : 0, duration: l.dur ?? 80, ease: "none", repeat: -1 });
        tweens.add(tw); made.push(tw);
        if (l.mode !== "solid") gsap.to(el, { y: gsap.utils.random(-16, 16), duration: gsap.utils.random(4, 8), yoyo: true, repeat: -1, ease: "sine.inOut" });
      });
      return () => made.forEach((t) => tweens.delete(t));
    },
    { scope: root }
  );

  return (
    <div className={`waves ${className}`} ref={root} aria-hidden="true">
      {urls.map((u, i) => <div className="wave" key={i} style={{ backgroundImage: `url(${u})` }} />)}
    </div>
  );
}
