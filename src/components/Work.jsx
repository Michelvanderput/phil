import { useRef } from "react";
import { gsap, useGSAP, revealLines, isCoarse, timecode } from "../lib/gsap.js";
import { films } from "../data.js";
import Still from "./Still.jsx";

const secs = (r) => { const [m, s] = r.split(":").map(Number); return m * 60 + s; };

export default function Work() {
  const root = useRef(null);

  useGSAP(
    () => {
      revealLines(".work__title");

      gsap.utils.toArray(".row:not(.row--end)").forEach((row) => {
        gsap.from(row.querySelector(".row__line"), { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: row, start: "top 92%", once: true } });
        gsap.from(row.querySelectorAll(".row__in"), { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.05, scrollTrigger: { trigger: row, start: "top 92%", once: true } });
      });

      if (isCoarse) return;
      // zwevend monitorvenster: volgt de cursor, en scrubt door de film op de x-positie in de rij
      const prev = root.current.querySelector(".preview");
      const scenes = gsap.utils.toArray(".preview__scene");
      const tcEl = prev.querySelector(".preview__tc");
      const bar = prev.querySelector(".preview__bar i");
      gsap.set(prev, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });
      const x = gsap.quickTo(prev, "x", { duration: 0.6, ease: "power3.out" });
      const y = gsap.quickTo(prev, "y", { duration: 0.6, ease: "power3.out" });
      const r = gsap.quickTo(prev, "rotation", { duration: 0.5, ease: "power3.out" });
      const shifts = scenes.map((s) => gsap.quickTo(s.firstChild, "xPercent", { duration: 0.4, ease: "power3.out" }));
      let lastX = 0, current = -1, row = null;

      const move = (e) => {
        x(e.clientX); y(e.clientY);
        r(gsap.utils.clamp(-10, 10, (e.clientX - lastX) * 0.5));
        lastX = e.clientX;
        if (row == null) return;
        const b = rows[row].getBoundingClientRect();
        const f = gsap.utils.clamp(0, 1, (e.clientX - b.left) / b.width);
        tcEl.textContent = timecode(f * secs(films[row].runtime));
        gsap.set(bar, { scaleX: f });
        shifts[row]((f - 0.5) * -10);
      };
      const list = root.current.querySelector(".work__list");
      const enter = (e) => { gsap.set(prev, { x: e.clientX, y: e.clientY }); lastX = e.clientX; addEventListener("pointermove", move, { passive: true }); gsap.to(prev, { scale: 1, opacity: 1, duration: 0.6, ease: "expo.out" }); };
      const leave = () => { removeEventListener("pointermove", move); gsap.to(prev, { scale: 0, opacity: 0, duration: 0.4, ease: "power3.in" }); list.removeAttribute("data-hover"); rows.forEach((o) => o.classList.remove("is-on")); current = -1; row = null; };
      list.addEventListener("pointerenter", enter);
      list.addEventListener("pointerleave", leave);

      const rows = gsap.utils.toArray(".row:not(.row--end)");
      rows.forEach((el, i) => {
        el.addEventListener("pointerenter", () => {
          if (current === i) return;
          const dir = i > current ? 1 : -1;
          list.dataset.hover = i;
          rows.forEach((o, k) => o.classList.toggle("is-on", k === i));
          scenes.forEach((t, k) => {
            if (k === i) gsap.fromTo(t, { clipPath: dir > 0 ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)", zIndex: 2 }, { clipPath: "inset(0% 0 0% 0)", duration: 0.7, ease: "expo.out" });
            else gsap.set(t, { zIndex: k === current ? 1 : 0 });
          });
          current = i; row = i;
          tcEl.textContent = "00:00:00"; gsap.set(bar, { scaleX: 0 });
        });
      });
      return () => removeEventListener("pointermove", move);
    },
    { scope: root }
  );

  return (
    <section className="work" id="werk" ref={root}>
      <div className="work__head">
        <h2 className="work__title">Geselecteerd werk</h2>
        <span className="work__count">({String(films.length).padStart(2, "0")} clips)</span>
      </div>

      <ul className="work__list">
        {films.map((f, i) => (
          <li key={f.title} className="row" data-cursor="Speel af">
            <i className="row__line" />
            <a href="#werk" onClick={(e) => e.preventDefault()}>
              <span className="row__mask"><span className="row__in row__idx">{String(i + 1).padStart(2, "0")}</span></span>
              <span className="row__mask row__main"><span className="row__in row__name">{f.title}</span></span>
              <span className="row__mask row__meta"><span className="row__in">{f.type} · {f.role}</span></span>
              <span className="row__mask row__year"><span className="row__in">{f.runtime} · {f.year}</span></span>
              <span className="row__arrow" aria-hidden="true">▶</span>
              <span className="row__thumb"><Still kind={f.kind} /><i className="row__lb" /><i className="row__lb row__lb--b" /></span>
            </a>
          </li>
        ))}
        <li className="row row--end"><i className="row__line" /></li>
      </ul>

      <div className="preview" aria-hidden="true">
        {films.map((f) => <div className="preview__scene" key={f.title}><div className="preview__shift"><Still kind={f.kind} /></div></div>)}
        <i className="reel__lb reel__lb--t" /><i className="reel__lb reel__lb--b" />
        <span className="preview__tc">00:00:00</span>
        <span className="preview__bar"><i /></span>
        <i className="vfc vfc--tl" /><i className="vfc vfc--tr" /><i className="vfc vfc--bl" /><i className="vfc vfc--br" />
      </div>
    </section>
  );
}
