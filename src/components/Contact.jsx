import { useRef } from "react";
import { gsap, useGSAP, SplitText, isCoarse } from "../lib/gsap.js";
import { email } from "../data.js";
import Logo from "./Logo.jsx";

export default function Contact() {
  const root = useRef(null);

  useGSAP(
    () => {
      // de donkere sectie "rolt open" terwijl je ernaartoe scrollt
      gsap.fromTo(".contact__bg", { scale: 0.9, borderRadius: "64px" }, {
        scale: 1, borderRadius: "0px", ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 20%", scrub: true },
      });

      SplitText.create(".contact__title", {
        type: "lines,chars", mask: "lines", autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.chars, { yPercent: 120, rotate: 8, duration: 1.2, ease: "expo.out", stagger: 0.025,
            scrollTrigger: { trigger: ".contact__title", start: "top 80%", once: true } }),
      });
      gsap.from(".contact__logo", { yPercent: 40, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".contact__logo", start: "top 100%", once: true } });

      // magnetische knop
      if (!isCoarse) {
        const btn = root.current.querySelector(".mail");
        const bx = gsap.quickTo(btn, "x", { duration: 0.6, ease: "elastic.out(1,.5)" });
        const by = gsap.quickTo(btn, "y", { duration: 0.6, ease: "elastic.out(1,.5)" });
        const mv = (e) => {
          const r = btn.getBoundingClientRect();
          bx((e.clientX - (r.left + r.width / 2)) * 0.35);
          by((e.clientY - (r.top + r.height / 2)) * 0.35);
        };
        const lv = () => { bx(0); by(0); };
        btn.addEventListener("pointermove", mv);
        btn.addEventListener("pointerleave", lv);
      }
    },
    { scope: root }
  );

  return (
    <section className="contact" id="contact" ref={root}>
      <div className="contact__bg" />
      <div className="contact__in">
        <p className="contact__label">(Contact)</p>
        <h2 className="contact__title">Laten we iets moois maken.</h2>
        <a className="mail" href={`mailto:${email}`} data-cursor="Mail">
          <span className="mail__t">{email}</span>
          <span className="mail__a">↗</span>
        </a>
        <div className="contact__logo"><Logo wander /></div>
        <footer className="foot">
          <span>© 2026 Phil</span>
          <span className="foot__links">
            <a href="#" className="roll" data-cursor="Open"><span>Instagram</span><span aria-hidden="true">Instagram</span></a>
            <a href="#" className="roll" data-cursor="Open"><span>LinkedIn</span><span aria-hidden="true">LinkedIn</span></a>
            <a href="#" className="roll" data-cursor="Open"><span>GitHub</span><span aria-hidden="true">GitHub</span></a>
          </span>
        </footer>
      </div>
    </section>
  );
}
