import { useRef } from "react";
import { gsap, useGSAP, reduceMotion } from "../lib/gsap.js";
import Still from "./Still.jsx";

const scenes = ["dusk", "neon", "ocean", "window", "dunes", "stage"];

/** Showreel-venster dat tijdens het scrollen opengaat tot beeldvullend. Klik = cut. */
export default function Reel() {
  const root = useRef(null);

  useGSAP(
    () => {
      const frames = gsap.utils.toArray(".reel__scene");
      gsap.set(frames, { opacity: 0, scale: 1.12 });
      let i = 0;
      const show = (n, d = 1.2) => {
        const f = frames[n];
        gsap.set(f, { zIndex: ++z });
        gsap.fromTo(f, { opacity: 0, scale: 1.14 }, { opacity: 1, scale: 1, duration: d, ease: "power2.out" });
        gsap.to(f, { scale: 1.06, duration: 6, ease: "none", delay: d });
        gsap.set(".reel__label b", { textContent: scenes[n] });
      };
      let z = 1, auto;
      const next = (d) => { i = (i + 1) % frames.length; show(i, d); loop(); };
      const loop = () => { auto?.kill(); auto = gsap.delayedCall(reduceMotion ? 99 : 3.2, next); };
      show(0, 0.01); loop();

      const flash = () => {
        gsap.fromTo(".reel__flash", { opacity: 0.85 }, { opacity: 0, duration: 0.5, ease: "power2.out" });
        next(0.05);
      };
      root.current.querySelector(".reel__frame").addEventListener("click", flash);

      // venster opent tijdens scrollen
      gsap.fromTo(".reel__frame",
        { clipPath: "inset(6% 14% 6% 14% round 28px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 5%", scrub: true } });
      gsap.fromTo(".reel__inner", { scale: 0.86 }, { scale: 1, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 5%", scrub: true } });
      gsap.from(".reel__hud > *", { opacity: 0, y: 12, stagger: 0.08, duration: 0.8, scrollTrigger: { trigger: root.current, start: "top 40%", once: true } });
    },
    { scope: root }
  );

  return (
    <section className="reel" id="reel" ref={root}>
      <div className="reel__frame" data-cursor="Knip">
        <div className="reel__inner">
          {scenes.map((k) => <div className="reel__scene" key={k}><Still kind={k} /></div>)}
        </div>
        <i className="reel__flash" />
        <div className="reel__lb reel__lb--t" /><div className="reel__lb reel__lb--b" />
        <div className="reel__hud">
          <span className="reel__rec"><i className="rec" />REC</span>
          <span className="reel__label">SCENE · <b>dusk</b></span>
          <span className="reel__meta">24 FPS · 4K · 2.39:1</span>
          <span className="reel__tc" data-tc>00:00:00</span>
        </div>
        <div className="reel__center"><span>Showreel&nbsp;’26</span></div>
        <i className="vfc vfc--tl" /><i className="vfc vfc--tr" /><i className="vfc vfc--bl" /><i className="vfc vfc--br" />
      </div>
    </section>
  );
}
