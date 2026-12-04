import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap.js";
import { steps } from "../data.js";
import Still from "./Still.jsx";
import Waves from "./Waves.jsx";
import { darkLayers, C } from "../lib/palette.js";

/** Horizontale "rol": de sectie pint en de filmstrip schuift zijwaarts tijdens het scrollen. */
export default function Process() {
  const root = useRef(null);

  useGSAP(
    () => {
      const track = root.current.querySelector(".proc__track");
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const counter = root.current.querySelector(".proc__n");
      const bar = root.current.querySelector(".proc__bar i");

      gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: root.current, start: "top top", end: () => "+=" + dist() * 1.1,
          pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (s) => {
            gsap.set(bar, { scaleX: s.progress });
            counter.textContent = String(Math.min(steps.length, Math.floor(s.progress * steps.length) + 1)).padStart(2, "0");
          },
        },
      });

      // stills binnen de kaarten schuiven iets tegen de richting in (parallax)
      gsap.utils.toArray(".pcard__img .still").forEach((img) => {
        gsap.fromTo(img, { xPercent: 8 }, { xPercent: -8, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist() * 1.1, scrub: true } });
      });
    },
    { scope: root }
  );

  return (
    <section className="proc dark" id="proces" ref={root}>
      <Waves className="proc__waves" layers={darkLayers("#1d1066", "#221270", "#281480")} />
      <div className="proc__hud">
        <span>Process</span>
        <span><b className="proc__n">01</b> / {String(steps.length).padStart(2, "0")}</span>
      </div>
      <div className="proc__track">
        <div className="proc__intro">
          <p className="proc__label">(Process)</p>
          <h2>From script<br />to <span className="it">grade.</span></h2>
          <p>Four steps, one story. Scroll through the reel.</p>
        </div>
        {steps.map((s) => (
          <article className="pcard" key={s.n}>
            <div className="pcard__img"><Still kind={s.kind} /><i className="reel__lb reel__lb--t" /><i className="reel__lb reel__lb--b" /></div>
            <div className="pcard__txt">
              <span className="pcard__n">{s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          </article>
        ))}
        <div className="proc__end" />
      </div>
      <div className="proc__bar"><i /></div>
    </section>
  );
}
