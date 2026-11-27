import { useRef } from "react";
import { gsap, useGSAP, SplitText, revealLines, reduceMotion } from "../lib/gsap.js";
import { stats, stack } from "../data.js";
import Logo from "./Logo.jsx";

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      revealLines(".about__label");

      // woord voor woord oplichten tijdens het scrollen
      const split = SplitText.create(".about__text", { type: "words" });
      gsap.fromTo(split.words, { opacity: 0.14 }, {
        opacity: 1, stagger: 0.12, ease: "none",
        scrollTrigger: { trigger: ".about__text", start: "top 78%", end: "bottom 45%", scrub: true },
      });

      // tellers
      gsap.utils.toArray(".stat__n").forEach((el) => {
        const o = { v: 0 }, end = Number(el.dataset.v);
        gsap.to(o, { v: end, duration: reduceMotion ? 0.01 : 2, ease: "power3.out", onUpdate: () => (el.textContent = Math.round(o.v)), scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
      gsap.from(".stat", { y: 40, opacity: 0, stagger: 0.12, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".stats", start: "top 90%", once: true } });

      // stack-pillen vallen na elkaar binnen
      gsap.from(".pill", { y: 30, opacity: 0, scale: 0.8, stagger: 0.06, duration: 0.8, ease: "back.out(2)", scrollTrigger: { trigger: ".pills", start: "top 90%", once: true } });

      // het logo kijkt mee en drijft langzaam
      gsap.to(".about__logo", { yPercent: -18, rotate: -6, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: root }
  );

  return (
    <section className="about" id="over" ref={root}>
      <p className="about__label">(Over)</p>
      <div className="about__logo"><Logo /></div>
      <p className="about__text">
        Ik ben Phil, ontwerper en frontend developer. Ik geloof dat een website geen brochure is maar een gesprek: hij kijkt terug, reageert en onthoudt je. Daarom bouw ik interfaces met beweging als vertrekpunt, scherp in design en strak in code.
      </p>
      <div className="stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <span className="stat__big"><b className="stat__n" data-v={s.value}>0</b>{s.suffix}</span>
            <span className="stat__l">{s.label}</span>
          </div>
        ))}
      </div>
      <ul className="pills">
        {stack.map((s) => <li className="pill" key={s}>{s}</li>)}
      </ul>
    </section>
  );
}
