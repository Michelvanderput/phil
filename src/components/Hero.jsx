import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap.js";
import Logo from "./Logo.jsx";

export default function Hero({ ready }) {
  const root = useRef(null);
  const tl = useRef(null);

  useGSAP(
    () => {
      gsap.set(".hero__title .line > span", { yPercent: 115, rotate: 4 });
      gsap.set([".hero__meta > *", ".hero__foot > *"], { opacity: 0, y: 20 });
      gsap.set(".hero__logo", { scale: 0.7, opacity: 0, rotate: -8 });
      gsap.set(".bar", { yPercent: 0 });

      tl.current = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } })
        .to(".bar--t", { yPercent: -100, duration: 1.6, ease: "expo.inOut" }, 0.1)
        .to(".bar--b", { yPercent: 100, duration: 1.6, ease: "expo.inOut" }, 0.1)
        .to(".hero__logo", { scale: 1, opacity: 1, rotate: 0, duration: 1.6 }, 0.2)
        .to(".hero__title .line > span", { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.12 }, 0.35)
        .to([".hero__meta > *", ".hero__foot > *"], { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.7);

      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero__logo-wrap", { yPercent: 25, rotate: 6, scale: 0.9, ease: "none", scrollTrigger: st });
      gsap.to(".hero__title", { yPercent: -22, ease: "none", scrollTrigger: st });
      gsap.to(".hero__foot", { opacity: 0, ease: "none", scrollTrigger: { ...st, end: "40% top" } });
    },
    { scope: root }
  );

  useGSAP(() => { if (ready) tl.current?.play(); }, { dependencies: [ready] });

  return (
    <section className="hero" id="top" ref={root}>
      <i className="bar bar--t" /><i className="bar bar--b" />
      <div className="hero__meta">
        <span>Filmmaker &amp; editor</span>
        <span>Showreel 2026</span>
      </div>

      <div className="hero__logo-wrap">
        <div className="hero__logo" data-cursor="Hoi!">
          <Logo wander intro />
        </div>
      </div>

      <h1 className="hero__title">
        <span className="line"><span>Ik vertel</span></span>
        <span className="line"><span>verhalen</span></span>
        <span className="line"><span className="it">in beeld.</span></span>
      </h1>

      <div className="hero__foot">
        <p>Regie, camera en montage voor merken, muziek en mensen met iets te vertellen. Elk frame is een keuze.</p>
        <span className="hero__scroll">Scroll om af te spelen <b>▶</b></span>
      </div>
    </section>
  );
}
