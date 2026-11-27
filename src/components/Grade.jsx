import { useRef } from "react";
import { gsap, useGSAP, reduceMotion } from "../lib/gsap.js";
import Still from "./Still.jsx";

/** Before/after color grade: drag the handle. Without interaction it sweeps back and forth on its own. */
export default function Grade() {
  const root = useRef(null);

  useGSAP(
    () => {
      const top = root.current.querySelector(".grade__top");
      const head = root.current.querySelector(".grade__head");
      const st = { p: 0.5 };
      const apply = () => {
        top.style.clipPath = `inset(0 ${100 - st.p * 100}% 0 0)`;
        head.style.left = st.p * 100 + "%";
      };
      apply();
      const demo = reduceMotion ? null : gsap.fromTo(st, { p: 0.12 }, { p: 0.88, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1, onUpdate: apply, paused: true });
      gsap.from(root.current, { y: 60, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 88%", once: true, onEnter: () => demo?.play() } });

      let drag = false;
      const set = (e) => {
        const b = root.current.getBoundingClientRect();
        st.p = gsap.utils.clamp(0, 1, (e.clientX - b.left) / b.width);
        apply();
      };
      const down = (e) => { drag = true; demo?.kill(); root.current.setPointerCapture(e.pointerId); set(e); };
      const move = (e) => drag && set(e);
      const up = () => (drag = false);
      root.current.addEventListener("pointerdown", down);
      root.current.addEventListener("pointermove", move);
      root.current.addEventListener("pointerup", up);
      root.current.addEventListener("pointercancel", up);
    },
    { scope: root }
  );

  return (
    <figure className="grade" ref={root} data-cursor="Drag">
      <div className="grade__flat"><Still kind="dusk" /></div>
      <div className="grade__top"><Still kind="dusk" /></div>
      <span className="grade__tag grade__tag--l">Grade</span>
      <span className="grade__tag grade__tag--r">Log</span>
      <i className="grade__head"><b /></i>
      <i className="reel__lb reel__lb--t" /><i className="reel__lb reel__lb--b" />
    </figure>
  );
}
