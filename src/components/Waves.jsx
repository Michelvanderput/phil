import { useMemo, useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, reduceMotion } from "../lib/gsap.js";
import { waveTexture } from "../lib/texture.js";

// alle golven versnellen mee met de scrollsnelheid (en bij een klik)
const tweens = new Set();
const proxy = { ts: 1 };
let hooked = false;
const apply = () => tweens.forEach((t) => t.timeScale(proxy.ts));
export const surge = (to = 9) => gsap.fromTo(proxy, { ts: to }, { ts: 1, duration: 2, ease: "power3.out", onUpdate: apply, overwrite: true });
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

/**
 * Lagen korrelgolven. Ze driften zijwaarts, ademen (schaal + deining), de korrel "kookt"
 * tussen twee varianten, en met `interactive` reageren ze op cursor (parallax) en klik (golf).
 */
export default function Waves({ layers, className = "", W = 720, H = 405, interactive = false }) {
  const root = useRef(null);
  const urls = useMemo(() => layers.map((l) => [waveTexture({ W, H, ...l }), waveTexture({ W, H, ...l, seed: (l.seed || 1) + 101 })]), []); // eslint-disable-line

  useGSAP(
    () => {
      hook();
      const made = [];
      const el = root.current;
      const pars = gsap.utils.toArray(".wave-par", el);

      gsap.utils.toArray(".wave", el).forEach((w, i) => {
        const l = layers[i];
        if (reduceMotion) return;
        const dir = l.dir ?? (i % 2 ? 1 : -1);
        const tw = gsap.fromTo(w, { xPercent: dir < 0 ? 0 : -50 }, { xPercent: dir < 0 ? -50 : 0, duration: l.dur ?? 80, ease: "none", repeat: -1 });
        tweens.add(tw); made.push(tw);
        if (l.mode !== "solid") {
          gsap.to(w, { y: gsap.utils.random(-26, 26), duration: gsap.utils.random(3.5, 7), yoyo: true, repeat: -1, ease: "sine.inOut" });
          gsap.set(w, { transformOrigin: "50% 0%" });
          gsap.to(w, { scaleY: gsap.utils.random(1.05, 1.12), duration: gsap.utils.random(4, 8), yoyo: true, repeat: -1, ease: "sine.inOut", delay: gsap.utils.random(0, 3) });
        }
      });

      // korrel-"boil": wisselt tussen twee korrelvarianten, alleen zichtbaar in beeld
      let on = false, f = 0, last = 0;
      const st = ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onToggle: (s) => (on = s.isActive) });
      const tick = (t) => {
        if (!on || reduceMotion || t - last < 0.14) return;
        last = t; f ^= 1; el.dataset.f = f;
      };
      gsap.ticker.add(tick);

      // cursor-parallax en klik-golf
      let move, down;
      if (interactive && !reduceMotion) {
        const qx = pars.map((p) => gsap.quickTo(p, "x", { duration: 1.1, ease: "power3.out" }));
        const qy = pars.map((p) => gsap.quickTo(p, "y", { duration: 1.1, ease: "power3.out" }));
        move = (e) => {
          const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
          pars.forEach((_, i) => { qx[i](-nx * (14 + i * 9)); qy[i](-ny * (8 + i * 5)); });
        };
        down = (e) => {
          const r = el.getBoundingClientRect();
          if (e.clientY < r.top || e.clientY > r.bottom) return;
          surge();
          gsap.fromTo(el, { scaleY: 1.03, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 1.2, ease: "elastic.out(1,.35)" });
        };
        addEventListener("pointermove", move, { passive: true });
        addEventListener("pointerdown", down);
      }

      return () => {
        made.forEach((t) => tweens.delete(t));
        gsap.ticker.remove(tick); st.kill();
        if (move) { removeEventListener("pointermove", move); removeEventListener("pointerdown", down); }
      };
    },
    { scope: root }
  );

  return (
    <div className={`waves ${className}`} ref={root} data-f="0" aria-hidden="true">
      {urls.map((u, i) => (
        <div className="wave-par" key={i}>
          <div className="wave">
            <i className="wave__f" style={{ backgroundImage: `url(${u[0]})` }} />
            <i className="wave__f" style={{ backgroundImage: `url(${u[1]})` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
