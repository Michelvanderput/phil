import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, reduceMotion } from "../lib/gsap.js";
import { strip } from "../data.js";
import Still from "./Still.jsx";

/** Filmstrip met perforatie: loopt oneindig en versnelt/kantelt met de scrollsnelheid. */
export default function Strip() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reduceMotion) return;
      const tw = gsap.to(".strip__track", { xPercent: -50, duration: 50, ease: "none", repeat: -1 });
      const skew = gsap.quickTo(".strip__reel", "skewY", { duration: 0.5, ease: "power3.out" });
      ScrollTrigger.create({
        trigger: root.current, start: "top bottom", end: "bottom top",
        onUpdate: (s) => {
          const v = s.getVelocity();
          gsap.to(tw, { timeScale: 1 + Math.min(Math.abs(v) / 250, 8), duration: 0.3, overwrite: true, onComplete: () => gsap.to(tw, { timeScale: 1, duration: 1.2 }) });
          skew(gsap.utils.clamp(-5, 5, v / -350));
        },
      });
    },
    { scope: root }
  );

  const frames = [...strip, ...strip];
  return (
    <section className="strip" ref={root} aria-label="Diensten">
      <div className="strip__reel">
        <div className="strip__track">
          {[0, 1].map((k) => (
            <div className="strip__set" key={k} aria-hidden={k === 1}>
              {frames.map(([w, kind], i) => (
                <figure className="frame" key={i}>
                  <Still kind={kind} />
                  <figcaption>{w}</figcaption>
                  <small>{String(i % strip.length + 1).padStart(2, "0")}A</small>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
