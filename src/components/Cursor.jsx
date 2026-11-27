import { useRef } from "react";
import { gsap, useGSAP, isCoarse } from "../lib/gsap.js";

/** Zoeker-cursor: vier haakjes die op elementen met data-cursor "scherpstellen". */
export default function Cursor() {
  const root = useRef(null);
  const label = useRef(null);

  useGSAP(
    () => {
      if (isCoarse) return;
      const box = root.current.querySelector(".vf");
      gsap.set(root.current, { xPercent: -50, yPercent: -50 });
      const x = gsap.quickTo(root.current, "x", { duration: 0.3, ease: "power3.out" });
      const y = gsap.quickTo(root.current, "y", { duration: 0.3, ease: "power3.out" });
      const size = (s, rot = 0) => gsap.to(box, { width: s, height: s, rotation: rot, duration: 0.55, ease: "expo.out" });

      const move = (e) => { x(e.clientX); y(e.clientY); };
      const over = (e) => {
        const t = e.target.closest?.("[data-cursor]");
        if (t) {
          label.current.textContent = t.dataset.cursor;
          size(104);
          gsap.to(label.current, { opacity: 1, scale: 1, duration: 0.3, delay: 0.06 });
          gsap.to(".vf__dot", { scale: 0, duration: 0.2 });
        } else {
          size(30);
          gsap.to(label.current, { opacity: 0, scale: 0.7, duration: 0.2 });
          gsap.to(".vf__dot", { scale: 1, duration: 0.3 });
        }
      };
      const down = () => gsap.to(box, { scale: 0.82, duration: 0.1 });
      const up = () => gsap.to(box, { scale: 1, duration: 0.6, ease: "elastic.out(1,.4)" });
      addEventListener("pointermove", move, { passive: true });
      addEventListener("pointerover", over);
      addEventListener("pointerdown", down);
      addEventListener("pointerup", up);
      return () => {
        removeEventListener("pointermove", move);
        removeEventListener("pointerover", over);
        removeEventListener("pointerdown", down);
        removeEventListener("pointerup", up);
      };
    },
    { scope: root }
  );

  return (
    <div className="cursor" ref={root} aria-hidden="true">
      <div className="vf"><i /><i /><i /><i /><b className="vf__dot" /><span ref={label} /></div>
    </div>
  );
}
