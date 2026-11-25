import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Phil from "./Phil.jsx";

gsap.registerPlugin(useGSAP);

export default function App() {
  const svgRef = useRef(null);
  const hintRef = useRef(null);

  useGSAP(
    () => {
      const svg = svgRef.current;
      const hint = hintRef.current;
      const sym = svg.querySelector(".sym");
      const ring = svg.querySelector(".ring");
      const core = svg.querySelector(".core");
      const cone = svg.querySelector(".cone");
      const eyes = [ring, core];
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

      gsap.set(eyes, { svgOrigin: "125 100" });
      gsap.set(sym, { svgOrigin: "128 170" });
      gsap.set(cone, { svgOrigin: "167 100" });

      const dur = reduce ? 0.05 : 0.45;
      const to = (t, p, m = 1) =>
        gsap.quickTo(t, p, { duration: dur * m, ease: "power3.out" });
      const qr = { x: to(ring, "x"), y: to(ring, "y") };
      const qc = { x: to(core, "x", 0.9), y: to(core, "y", 0.9) };
      const qs = to(sym, "rotation", 1.3);
      const qk = to(cone, "rotation", 1.3);
      const qx = to(sym, "x", 1.3);

      function look(px, py) {
        const r = svg.getBoundingClientRect();
        const s = r.width / 240; // 1 svg-eenheid in pixels
        const lx = r.left + (125 - 8) * s;
        const ly = r.top + (100 - 8) * s; // middelpunt van de lens
        const dx = px - lx;
        const dy = py - ly;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / (r.width * 0.6));
        const nx = (dx / d) * k;
        const ny = (dy / d) * k;
        qr.x(nx * 7);
        qr.y(ny * 7);
        qc.x(nx * 10.5);
        qc.y(ny * 10.5);
        qs(nx * 4);
        qk(-nx * 5 + ny * 3);
        qx(nx * 4);
      }

      let idle = null;
      let wanderT = null;

      function wander() {
        look(
          gsap.utils.random(innerWidth * 0.05, innerWidth * 0.95),
          gsap.utils.random(innerHeight * 0.05, innerHeight * 0.95)
        );
        wanderT = gsap.delayedCall(gsap.utils.random(0.8, 1.9), wander);
      }

      function activity() {
        wanderT?.kill();
        idle?.kill();
        if (!reduce) idle = gsap.delayedCall(2.6, wander);
        gsap.to(hint, { opacity: 0, duration: 0.4, overwrite: true });
      }

      function blink() {
        gsap
          .timeline()
          .to(eyes, { scaleY: 0.08, duration: 0.07, ease: "power1.in" })
          .to(eyes, { scaleY: 1, duration: 0.16, ease: "power2.out" });
      }

      function shutter() {
        gsap
          .timeline()
          .to(sym, { scaleX: 1.04, scaleY: 0.95, duration: 0.06, ease: "power2.out" }, 0)
          .to(sym, { scaleX: 1, scaleY: 1, duration: 0.5, ease: "elastic.out(1,.35)" }, 0.06)
          .to(eyes, { scale: 0.55, duration: 0.06, ease: "power2.in" }, 0)
          .to(eyes, { scale: 1, duration: 0.5, ease: "elastic.out(1,.45)" }, 0.06);
      }

      const onMove = (e) => {
        look(e.clientX, e.clientY);
        activity();
      };
      const onDown = (e) => {
        look(e.clientX, e.clientY);
        activity();
        shutter();
      };
      const onLeave = () => {
        if (!reduce) wander();
      };
      addEventListener("pointermove", onMove, { passive: true });
      addEventListener("pointerdown", onDown);
      addEventListener("pointerleave", onLeave);

      // blinken op willekeurige momenten
      (function loopBlink() {
        gsap.delayedCall(gsap.utils.random(2.5, 5.5), () => {
          if (!reduce) blink();
          loopBlink();
        });
      })();

      // intro: kijk even rond, daarna wacht hij op jou
      gsap.from(sym, { opacity: 0, y: 30, duration: 0.7, ease: "power3.out" });
      gsap.delayedCall(0.9, () => {
        const w = innerWidth;
        const h = innerHeight;
        look(w * 0.2, h * 0.3);
        gsap.delayedCall(0.6, () => look(w * 0.8, h * 0.35));
        gsap.delayedCall(1.3, () => look(w * 0.5, h * 0.85));
        gsap.delayedCall(2.1, () => look(w * 0.5, h * 0.45));
      });
      if (!reduce) idle = gsap.delayedCall(4.5, wander);

      return () => {
        removeEventListener("pointermove", onMove);
        removeEventListener("pointerdown", onDown);
        removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: svgRef }
  );

  return (
    <>
      <Phil ref={svgRef} />
      <div className="hint" ref={hintRef}>
        Beweeg je muis of vinger. Klik en hij schrikt even.
      </div>
    </>
  );
}
