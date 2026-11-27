import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, reduceMotion } from "../lib/gsap.js";
import { services } from "../data.js";

function Row({ dir, outline }) {
  const items = [...services, ...services];
  return (
    <div className={`mq__row ${outline ? "is-outline" : ""}`} data-dir={dir}>
      <div className="mq__track">
        {[0, 1].map((k) => (
          <div className="mq__set" key={k} aria-hidden={k === 1}>
            {items.map((s, i) => (
              <span className="mq__item" key={i}>
                {s}<i className="mq__star">✺</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (reduceMotion) return;
      const loops = gsap.utils.toArray(".mq__row").map((row) => {
        const dir = Number(row.dataset.dir);
        const tw = gsap.fromTo(row.querySelector(".mq__track"), { xPercent: dir === 1 ? 0 : -50 }, { xPercent: dir === 1 ? -50 : 0, duration: 40, ease: "none", repeat: -1 });
        return tw;
      });
      gsap.to(".mq__star", { rotation: 360, duration: 6, ease: "none", repeat: -1 });

      // scrollsnelheid versnelt de band en kantelt de rijen
      const skew = gsap.quickTo(root.current.querySelector(".mq__rows"), "skewY", { duration: 0.5, ease: "power3.out" });
      ScrollTrigger.create({
        trigger: root.current, start: "top bottom", end: "bottom top",
        onUpdate: (s) => {
          const v = s.getVelocity();
          loops.forEach((l) =>
            gsap.to(l, {
              timeScale: 1 + Math.min(Math.abs(v) / 250, 8), duration: 0.3, overwrite: true,
              onComplete: () => gsap.to(l, { timeScale: 1, duration: 1.2 }),
            })
          );
          skew(gsap.utils.clamp(-6, 6, v / -300));
        },
      });
    },
    { scope: root }
  );

  return (
    <section className="mq" ref={root} aria-label="Diensten">
      <div className="mq__rows">
        <Row dir={1} />
        <Row dir={-1} outline />
      </div>
    </section>
  );
}
