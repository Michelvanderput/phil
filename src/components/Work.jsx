import { useRef } from "react";
import { gsap, useGSAP, revealLines, isCoarse, reduceMotion } from "../lib/gsap.js";
import { projects } from "../data.js";
import Thumb from "./Thumb.jsx";

export default function Work() {
  const root = useRef(null);

  useGSAP(
    () => {
      revealLines(".work__title");

      // rijen schuiven binnen, lijnen tekenen zich
      gsap.utils.toArray(".row:not(.row--end)").forEach((row) => {
        gsap.from(row.querySelectorAll(".row__line"), { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: row, start: "top 92%", once: true } });
        gsap.from(row.querySelectorAll(".row__in"), { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.05, scrollTrigger: { trigger: row, start: "top 92%", once: true } });
      });

      if (isCoarse) return;
      // zwevende preview volgt de cursor en zwiept mee met de snelheid
      const prev = root.current.querySelector(".preview");
      const thumbs = gsap.utils.toArray(".preview .thumb");
      gsap.set(prev, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });
      const x = gsap.quickTo(prev, "x", { duration: 0.6, ease: "power3.out" });
      const y = gsap.quickTo(prev, "y", { duration: 0.6, ease: "power3.out" });
      const r = gsap.quickTo(prev, "rotation", { duration: 0.5, ease: "power3.out" });
      let lastX = 0, current = -1;

      const move = (e) => {
        x(e.clientX); y(e.clientY);
        r(gsap.utils.clamp(-14, 14, (e.clientX - lastX) * 0.6));
        lastX = e.clientX;
      };
      const list = root.current.querySelector(".work__list");
      const enter = (e) => { gsap.set(prev, { x: e.clientX, y: e.clientY }); lastX = e.clientX; addEventListener("pointermove", move, { passive: true }); gsap.to(prev, { scale: 1, opacity: 1, duration: 0.6, ease: "expo.out" }); };
      const leave = () => { removeEventListener("pointermove", move); gsap.to(prev, { scale: 0, opacity: 0, duration: 0.4, ease: "power3.in" }); list.removeAttribute("data-hover"); current = -1; };
      list.addEventListener("pointerenter", enter);
      list.addEventListener("pointerleave", leave);

      const rows = gsap.utils.toArray(".row:not(.row--end)");
      rows.forEach((row, i) => {
        row.addEventListener("pointerenter", () => {
          if (current === i) return;
          const dir = i > current ? 1 : -1;
          list.dataset.hover = i;
          rows.forEach((o, k) => o.classList.toggle("is-on", k === i));
          thumbs.forEach((t, k) => {
            if (k === i) gsap.fromTo(t, { clipPath: dir > 0 ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)", zIndex: 2 }, { clipPath: "inset(0% 0 0% 0)", duration: 0.7, ease: "expo.out" });
            else if (k === current) gsap.set(t, { zIndex: 1 });
            else gsap.set(t, { zIndex: 0 });
          });
          current = i;
        });
      });
      return () => { removeEventListener("pointermove", move); };
    },
    { scope: root }
  );

  return (
    <section className="work" id="werk" ref={root}>
      <div className="work__head">
        <h2 className="work__title">Geselecteerd werk</h2>
        <span className="work__count">({String(projects.length).padStart(2, "0")})</span>
      </div>

      <ul className="work__list">
        {projects.map((p, i) => (
          <li key={p.title} className="row" data-cursor="Bekijk">
            <i className="row__line" />
            <a href="#werk" onClick={(e) => e.preventDefault()}>
              <span className="row__mask"><span className="row__in row__idx">{String(i + 1).padStart(2, "0")}</span></span>
              <span className="row__mask row__main">
                <span className="row__in row__name">{p.title}</span>
              </span>
              <span className="row__mask row__meta"><span className="row__in">{p.type} · {p.tags.join(", ")}</span></span>
              <span className="row__mask row__year"><span className="row__in">{p.year}</span></span>
              <span className="row__arrow" aria-hidden="true">↗</span>
              <Thumb p={p} className="row__thumb" />
            </a>
          </li>
        ))}
        <li className="row row--end"><i className="row__line" /></li>
      </ul>

      <div className="preview" aria-hidden="true">
        {projects.map((p) => <Thumb key={p.title} p={p} />)}
      </div>
    </section>
  );
}
