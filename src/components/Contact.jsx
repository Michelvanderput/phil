import { useRef, useState } from "react";
import { gsap, useGSAP, SplitText, isCoarse, padMasks } from "../lib/gsap.js";
import { email } from "../data.js";
import Logo from "./Logo.jsx";

const date = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "2-digit", year: "2-digit" }).format(new Date());

export default function Contact() {
  const root = useRef(null);
  const [take, setTake] = useState(1);
  const snapRef = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(".contact__bg", { scale: 0.9, borderRadius: "64px" }, {
        scale: 1, borderRadius: "0px", ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 20%", scrub: true },
      });

      SplitText.create(".contact__title", {
        type: "lines,chars", mask: "lines", autoSplit: true,
        onSplit: (self) => {
          padMasks(self);
          return gsap.from(self.chars, { yPercent: 120, rotate: 8, duration: 1.2, ease: "expo.out", stagger: 0.025,
            scrollTrigger: { trigger: ".contact__title", start: "top 80%", once: true } });
        },
      });

      // klapborden: arm omhoog, dan dichtklappen
      const arm = root.current.querySelector(".clap__arm");
      const body = root.current.querySelector(".clap");
      gsap.set(arm, { rotation: -26, transformOrigin: "0% 100%" });
      snapRef.current = () => {
        gsap.timeline()
          .to(arm, { rotation: -26, duration: 0.25, ease: "power2.out" })
          .to(arm, { rotation: 0, duration: 0.12, ease: "power4.in" })
          .fromTo(body, { y: 0 }, { y: 4, duration: 0.05, yoyo: true, repeat: 3, ease: "none" }, "<0.1")
          .fromTo(".clap__flash", { opacity: 0.9 }, { opacity: 0, duration: 0.4 }, "<");
      };
      gsap.from(body, { y: 80, opacity: 0, rotate: -3, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: body, start: "top 90%", once: true, onEnter: () => gsap.delayedCall(0.9, snapRef.current) } });
      gsap.fromTo(".contact__title", { fontStretch: "72%" }, { fontStretch: "100%", ease: "none", scrollTrigger: { trigger: ".contact__title", start: "top 95%", end: "top 35%", scrub: true } });
      gsap.from(".contact__logo", { yPercent: 40, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".contact__logo", start: "top 100%", once: true } });

      if (!isCoarse) {
        const btn = root.current.querySelector(".mail");
        const bx = gsap.quickTo(btn, "x", { duration: 0.6, ease: "elastic.out(1,.5)" });
        const by = gsap.quickTo(btn, "y", { duration: 0.6, ease: "elastic.out(1,.5)" });
        btn.addEventListener("pointermove", (e) => {
          const r = btn.getBoundingClientRect();
          bx((e.clientX - (r.left + r.width / 2)) * 0.35);
          by((e.clientY - (r.top + r.height / 2)) * 0.35);
        });
        btn.addEventListener("pointerleave", () => { bx(0); by(0); });
      }
    },
    { scope: root }
  );

  const clap = () => { setTake((t) => t + 1); snapRef.current?.(); };

  const fields = [["Production", "Your project"], ["Director", "Phil"], ["Camera", "Phil"], ["Scene", "01"], ["Take", String(take).padStart(2, "0")], ["Date", date]];

  return (
    <section className="contact dark" id="contact" ref={root}>
      <div className="contact__bg" />
      <div className="contact__in">
        <p className="contact__label">(Contact)</p>
        <h2 className="contact__title">Ready for <span className="it">your take?</span></h2>

        <div className="contact__row">
          <div className="clap" role="button" tabIndex={0} data-cursor="Clap!" onClick={clap} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && clap()} aria-label="Snap the clapperboard">
            <div className="clap__arm" />
            <div className="clap__top" />
            <div className="clap__board">
              {fields.map(([k, v]) => (
                <div className="clap__f" key={k}><small>{k}</small><b>{v}</b></div>
              ))}
            </div>
            <i className="clap__flash" />
          </div>
          <div className="contact__logo"><Logo wander /></div>
        </div>

        <a className="mail" href={`mailto:${email}`} data-cursor="Mail">
          <span className="mail__t">{email}</span>
          <span className="mail__a">↗</span>
        </a>

        <footer className="foot">
          <span>© 2026 Phil · Fin.</span>
          <span className="foot__links">
            <a href="#" className="roll" data-cursor="Open"><span>Vimeo</span><span aria-hidden="true">Vimeo</span></a>
            <a href="#" className="roll" data-cursor="Open"><span>Instagram</span><span aria-hidden="true">Instagram</span></a>
            <a href="#" className="roll" data-cursor="Open"><span>LinkedIn</span><span aria-hidden="true">LinkedIn</span></a>
          </span>
        </footer>
      </div>
    </section>
  );
}
