import { useRef } from "react";
import { gsap, useGSAP, isCoarse } from "../lib/gsap.js";

/** Eigen cursor: een stip die uitgroeit tot een label boven elementen met data-cursor. */
export default function Cursor() {
  const root = useRef(null);
  const label = useRef(null);

  useGSAP(
    () => {
      if (isCoarse) return;
      const dot = root.current.firstChild;
      gsap.set(root.current, { xPercent: -50, yPercent: -50 });
      const x = gsap.quickTo(root.current, "x", { duration: 0.35, ease: "power3.out" });
      const y = gsap.quickTo(root.current, "y", { duration: 0.35, ease: "power3.out" });

      const move = (e) => { x(e.clientX); y(e.clientY); };
      const over = (e) => {
        const t = e.target.closest?.("[data-cursor]");
        if (t) {
          label.current.textContent = t.dataset.cursor;
          gsap.to(dot, { width: 92, height: 92, duration: 0.5, ease: "expo.out" });
          gsap.to(label.current, { opacity: 1, scale: 1, duration: 0.3, delay: 0.05 });
        } else {
          gsap.to(dot, { width: 14, height: 14, duration: 0.5, ease: "expo.out" });
          gsap.to(label.current, { opacity: 0, scale: 0.6, duration: 0.2 });
        }
      };
      const down = () => gsap.to(dot, { scale: 0.8, duration: 0.12 });
      const up = () => gsap.to(dot, { scale: 1, duration: 0.5, ease: "elastic.out(1,.4)" });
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
      <div className="cursor__dot"><span ref={label} /></div>
    </div>
  );
}
