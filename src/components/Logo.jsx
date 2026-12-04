import { useRef } from "react";
import { gsap, useGSAP, reduceMotion } from "../lib/gsap.js";
import { logoTextures } from "../lib/texture.js";

/**
 * Het Phil-teken. De lens volgt de pointer, de kop kantelt mee, hij knippert,
 * schrikt bij een klik en kijkt rond zodra niemand beweegt.
 * Kleuren via CSS: --logo-body, --logo-sclera, --logo-iris, --logo-core.
 */
export default function Logo({ className = "", wander = false, intro = false }) {
  const ref = useRef(null);
  const tex = logoTextures();

  useGSAP(
    () => {
      const svg = ref.current;
      const q = (s) => svg.querySelector(s);
      const sym = q(".sym"), ring = q(".ring"), core = q(".core"), cone = q(".cone");
      const eyes = [ring, core];

      gsap.set(eyes, { svgOrigin: "125 100" });
      gsap.set(sym, { svgOrigin: "128 170" });
      gsap.set(cone, { svgOrigin: "167 100" });

      const dur = reduceMotion ? 0.05 : 0.45;
      const qt = (t, p, m = 1) => gsap.quickTo(t, p, { duration: dur * m, ease: "power3.out" });
      const rx = qt(ring, "x"), ry = qt(ring, "y");
      const cx = qt(core, "x", 0.9), cy = qt(core, "y", 0.9);
      const rot = qt(sym, "rotation", 1.3), crot = qt(cone, "rotation", 1.3), sx = qt(sym, "x", 1.3);

      let last = [innerWidth / 2, innerHeight / 2];
      function look(px, py) {
        last = [px, py];
        const r = svg.getBoundingClientRect();
        const s = r.width / 240;
        const lx = r.left + 117 * s, ly = r.top + 92 * s; // middelpunt lens
        const dx = px - lx, dy = py - ly;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / (Math.max(r.width, 160) * 0.6));
        const nx = (dx / d) * k, ny = (dy / d) * k;
        rx(nx * 7); ry(ny * 7);
        cx(nx * 10.5); cy(ny * 10.5);
        rot(nx * 4); crot(-nx * 5 + ny * 3); sx(nx * 4);
      }

      let idle, wanderT, dead = false, blinkT;
      const wanderStep = () => {
        look(gsap.utils.random(innerWidth * 0.05, innerWidth * 0.95), gsap.utils.random(innerHeight * 0.05, innerHeight * 0.95));
        wanderT = gsap.delayedCall(gsap.utils.random(0.8, 1.9), wanderStep);
      };
      const activity = () => {
        wanderT?.kill(); idle?.kill();
        if (wander && !reduceMotion) idle = gsap.delayedCall(2.6, wanderStep);
      };

      const blink = () =>
        gsap.timeline()
          .to(eyes, { scaleY: 0.08, duration: 0.07, ease: "power1.in" })
          .to(eyes, { scaleY: 1, duration: 0.16, ease: "power2.out" });
      const loopBlink = () => {
        blinkT = gsap.delayedCall(gsap.utils.random(2.5, 5.5), () => {
          if (dead) return;
          if (!reduceMotion) blink();
          loopBlink();
        });
      };
      const shutter = () =>
        gsap.timeline()
          .to(sym, { scaleX: 1.04, scaleY: 0.95, duration: 0.06, ease: "power2.out" }, 0)
          .to(sym, { scaleX: 1, scaleY: 1, duration: 0.5, ease: "elastic.out(1,.35)" }, 0.06)
          .to(eyes, { scale: 0.55, duration: 0.06, ease: "power2.in" }, 0)
          .to(eyes, { scale: 1, duration: 0.5, ease: "elastic.out(1,.45)" }, 0.06);

      const onMove = (e) => { look(e.clientX, e.clientY); activity(); };
      const onDown = (e) => { look(e.clientX, e.clientY); activity(); if (!reduceMotion) shutter(); };
      const onScroll = () => look(...last);
      addEventListener("pointermove", onMove, { passive: true });
      addEventListener("pointerdown", onDown);
      addEventListener("scroll", onScroll, { passive: true });
      loopBlink();

      if (intro) {
        const w = innerWidth, h = innerHeight;
        gsap.delayedCall(0.4, () => look(w * 0.2, h * 0.3));
        gsap.delayedCall(1.0, () => look(w * 0.8, h * 0.35));
        gsap.delayedCall(1.7, () => look(w * 0.5, h * 0.85));
        gsap.delayedCall(2.5, () => look(w * 0.5, h * 0.45));
      }
      if (wander && !reduceMotion) idle = gsap.delayedCall(intro ? 4.5 : 2.6, wanderStep);

      return () => {
        dead = true;
        blinkT?.kill(); idle?.kill(); wanderT?.kill();
        removeEventListener("pointermove", onMove);
        removeEventListener("pointerdown", onDown);
        removeEventListener("scroll", onScroll);
      };
    },
    { scope: ref }
  );

  return (
    <svg ref={ref} className={`logo ${className}`} viewBox="8 8 240 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Phil mark, a camera-P whose lens follows you">
      <g className="sym">
        <path fill="var(--logo-body)" fillRule="evenodd" d="M49 56A8 8 0 0 1 57 48H149A20 20 0 0 1 169 68V132A20 20 0 0 1 149 152H97V200A8 8 0 0 1 89 208H57A8 8 0 0 1 49 200Z M147 100A22 22 0 1 0 103 100A22 22 0 1 0 147 100Z" />
        <image href={tex.body} x="49" y="48" width="120" height="160" style={{ imageRendering: "pixelated" }} />
        <g className="cone">
          <path fill="var(--logo-body)" d="M167 84A8 8 0 0 1 170.76 77.22L194.76 62.22A8 8 0 0 1 207 69L207 131A8 8 0 0 1 194.76 137.78L170.76 122.78A8 8 0 0 1 167 116Z" />
          <image href={tex.cone} x="166" y="60" width="44" height="80" style={{ imageRendering: "pixelated" }} />
        </g>
        <circle cx="125" cy="100" r="22" fill="var(--logo-sclera)" />
        <circle className="ring" cx="125" cy="100" r="14" fill="var(--logo-iris)" />
        <circle className="core" cx="125" cy="100" r="6" fill="var(--logo-core)" />
      </g>
    </svg>
  );
}
