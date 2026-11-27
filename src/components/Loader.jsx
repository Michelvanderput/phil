import { useRef } from "react";
import { gsap, useGSAP, reduceMotion } from "../lib/gsap.js";
import Logo from "./Logo.jsx";

/** Film-leader: aftellen 3-2-1 met radiale sweep, flits, logo, dan opent de sluiter. */
export default function Loader({ onDone }) {
  const root = useRef(null);
  const num = useRef(null);

  useGSAP(
    (_, contextSafe) => {
      // het getal optisch centreren: offset berekend uit de echte glyph-afmetingen (niet uit de regelbox)
      const center = (n) => {
        const el = num.current, fs = parseFloat(getComputedStyle(el).fontSize);
        const ctx = document.createElement("canvas").getContext("2d");
        ctx.font = `${fs}px "Instrument Serif", Georgia, serif`;
        const m = ctx.measureText(String(n));
        const fa = m.fontBoundingBoxAscent ?? fs * 0.8, fd = m.fontBoundingBoxDescent ?? fs * 0.2;
        const baseline = (fs - (fa + fd)) / 2 + fa;
        const inkMidY = baseline - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
        const inkMidX = (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
        gsap.set(el, { x: m.width / 2 - inkMidX, y: fs / 2 - inkMidY });
      };
      const build = contextSafe(() => {
      const sp = reduceMotion ? 0.05 : 1;
      const tl = gsap.timeline();
      [3, 2, 1].forEach((n, i) => {
        tl.call(() => { num.current.textContent = n; center(n); }, null, i * 0.55 * sp)
          .fromTo(".leader__sweep", { "--a": "0deg" }, { "--a": "360deg", duration: 0.55 * sp, ease: "none" }, i * 0.55 * sp)
          .fromTo(num.current, { scale: 1.25, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.2 * sp, ease: "power2.out" }, i * 0.55 * sp);
      });
      tl.to(".leader__ring", { opacity: 0, duration: 0.1 }, 1.65 * sp)
        .set(".flash", { opacity: 1 }, 1.65 * sp)
        .to(".flash", { opacity: 0, duration: 0.35 * sp, ease: "power2.out" }, 1.7 * sp)
        .set(num.current, { display: "none" }, 1.65 * sp)
        .fromTo(".loader__logo", { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5 * sp, ease: "back.out(2.4)" }, 1.7 * sp)
        // sluiter opent: boven- en onderhelft schuiven weg
        .to(".loader__logo", { opacity: 0, scale: 1.2, duration: 0.3 * sp, ease: "power2.in" }, 2.45 * sp)
        .to(".shutter--t", { yPercent: -100, duration: 0.9 * sp, ease: "expo.inOut" }, 2.55 * sp)
        .to(".shutter--b", { yPercent: 100, duration: 0.9 * sp, ease: "expo.inOut" }, 2.55 * sp)
        .call(onDone, null, 2.95 * sp)
        .set(root.current, { display: "none" });
      });
      document.fonts.load('1em "Instrument Serif"').then(build, build);
    },
    { scope: root }
  );

  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="shutter shutter--t" />
      <div className="shutter shutter--b" />
      <div className="leader">
        <div className="leader__ring"><i className="leader__sweep" /><i className="leader__x" /><i className="leader__y" /></div>
        <span className="leader__num" ref={num}>3</span>
        <Logo className="loader__logo" />
      </div>
      <div className="flash" />
    </div>
  );
}
