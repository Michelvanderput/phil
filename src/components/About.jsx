import { useRef } from "react";
import { gsap, useGSAP, SplitText, revealLines, reduceMotion } from "../lib/gsap.js";
import { stats, tools } from "../data.js";
import Logo from "./Logo.jsx";
import Grade from "./Grade.jsx";

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      revealLines(".about__label");

      const split = SplitText.create(".about__text", { type: "words" });
      gsap.fromTo(split.words, { opacity: 0.14 }, {
        opacity: 1, stagger: 0.12, ease: "none",
        scrollTrigger: { trigger: ".about__text", start: "top 78%", end: "bottom 45%", scrub: true },
      });

      gsap.utils.toArray(".stat__n").forEach((el) => {
        const o = { v: 0 }, end = Number(el.dataset.v);
        gsap.to(o, { v: end, duration: reduceMotion ? 0.01 : 2, ease: "power3.out", onUpdate: () => (el.textContent = Math.round(o.v)), scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
      gsap.from(".stat", { y: 40, opacity: 0, stagger: 0.12, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".stats", start: "top 90%", once: true } });
      gsap.from(".pill", { y: 30, opacity: 0, scale: 0.8, stagger: 0.06, duration: 0.8, ease: "back.out(2)", scrollTrigger: { trigger: ".pills", start: "top 90%", once: true } });
      gsap.to(".about__logo", { yPercent: -18, rotate: -6, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: root }
  );

  return (
    <section className="about" id="over" ref={root}>
      <p className="about__label">(About)</p>
      <div className="about__logo"><Logo /></div>
      <p className="about__text">
        I'm Phil, a filmmaker and editor. I shot my first story because I wanted to see what the lens saw, and found out in the edit that this is where it really happens. Rhythm, silence, a well-timed cut: that's where a film wins your attention.
      </p>

      <Grade />
      <p className="about__cap">Drag across the frame: graded on the left, raw log footage on the right.</p>

      <div className="stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <span className="stat__big"><b className="stat__n" data-v={s.value}>0</b>{s.suffix}</span>
            <span className="stat__l">{s.label}</span>
          </div>
        ))}
      </div>
      <ul className="pills">
        {tools.map((s) => <li className="pill" key={s}>{s}</li>)}
      </ul>
    </section>
  );
}
