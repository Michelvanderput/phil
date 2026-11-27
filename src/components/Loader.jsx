import { useRef } from "react";
import { gsap, useGSAP, reduceMotion } from "../lib/gsap.js";
import Logo from "./Logo.jsx";

export default function Loader({ onDone }) {
  const root = useRef(null);
  const num = useRef(null);

  useGSAP(
    () => {
      const counter = { v: 0 };
      const tl = gsap.timeline();
      tl.from(".loader__logo", { scale: 0.6, opacity: 0, duration: 0.7, ease: "back.out(2)" })
        .to(counter, {
          v: 100,
          duration: reduceMotion ? 0.2 : 1.6,
          ease: "power2.inOut",
          onUpdate: () => (num.current.textContent = String(Math.round(counter.v)).padStart(3, "0")),
        }, 0.1)
        .to(".loader__inner", { yPercent: -40, opacity: 0, duration: 0.5, ease: "power3.in" })
        .to(root.current, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.1")
        .call(onDone, null, "-=0.55")
        .set(root.current, { display: "none" });
    },
    { scope: root }
  );

  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="loader__inner">
        <Logo className="loader__logo" intro />
        <span className="loader__num" ref={num}>000</span>
      </div>
    </div>
  );
}
