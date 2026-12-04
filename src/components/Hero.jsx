import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap.js";
import Logo from "./Logo.jsx";
import Waves from "./Waves.jsx";
import { heroLayers } from "../lib/palette.js";

export default function Hero({ ready }) {
  const root = useRef(null);
  const tl = useRef(null);

  useGSAP(
    () => {
      gsap.set(".hero__title .line > span", { yPercent: 115, rotate: 4 });
      gsap.set([".hero__meta > *", ".hero__foot > *"], { opacity: 0, y: 20 });
      gsap.set(".hero__logo", { scale: 0.7, opacity: 0, rotate: -8 });
      gsap.set(".bar", { yPercent: 0 });

      // de breedte-as van het font ademt mee: smal bij binnenkomst, daarna reageert hij op de cursor
      const lines = gsap.utils.toArray(".hero__title .line > span:not(.it)");
      const wd = { w: 66 };
      const setW = () => lines.forEach((e) => (e.style.fontStretch = wd.w + "%"));
      setW();
      let armed = false;
      const qw = gsap.quickTo(wd, "w", { duration: 0.9, ease: "power3.out", onUpdate: setW });

      tl.current = gsap.timeline({ paused: true, defaults: { ease: "expo.out" }, onComplete: () => (armed = true) })
        .to(wd, { w: 100, duration: 1.8, onUpdate: setW }, 0.2)
        .to(".bar--t", { yPercent: -100, duration: 1.6, ease: "expo.inOut" }, 0.1)
        .to(".bar--b", { yPercent: 100, duration: 1.6, ease: "expo.inOut" }, 0.1)
        .to(".hero__logo", { scale: 1, opacity: 1, rotate: 0, duration: 1.6 }, 0.2)
        .to(".hero__title .line > span", { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.12 }, 0.35)
        .to([".hero__meta > *", ".hero__foot > *"], { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.7);

      const onMove = (e) => armed && qw(78 + 22 * (e.clientX / innerWidth));
      addEventListener("pointermove", onMove, { passive: true });

      gsap.to(".hero__logo", { y: -16, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(".hero__waves", { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });

      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero__logo-wrap", { yPercent: 25, rotate: 6, scale: 0.9, ease: "none", scrollTrigger: st });
      gsap.to(".hero__title", { yPercent: -22, ease: "none", scrollTrigger: st });
      gsap.to(".hero__foot", { opacity: 0, ease: "none", scrollTrigger: { ...st, end: "40% top" } });
      return () => removeEventListener("pointermove", onMove);
    },
    { scope: root }
  );

  useGSAP(() => { if (ready) tl.current?.play(); }, { dependencies: [ready] });

  return (
    <section className="hero" id="top" ref={root}>
      <Waves className="hero__waves" layers={heroLayers} />
      <i className="bar bar--t" /><i className="bar bar--b" />
      <div className="hero__meta">
        <span>Filmmaker &amp; editor</span>
        <span>Showreel 2026</span>
      </div>

      <div className="hero__logo-wrap">
        <div className="hero__logo" data-cursor="Hi!">
          <Logo wander intro />
        </div>
      </div>

      <h1 className="hero__title">
        <span className="line"><span>I tell</span></span>
        <span className="line"><span>stories</span></span>
        <span className="line"><span className="it">on screen.</span></span>
      </h1>

      <div className="hero__foot">
        <p>Direction, camera and editing for brands, music and people with something to say. Every frame is a choice.</p>
        <span className="hero__scroll">Scroll to play <b>▶</b></span>
      </div>
    </section>
  );
}
