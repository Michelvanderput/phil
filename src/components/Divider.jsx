import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap.js";
import { dividerLayers } from "../lib/palette.js";
import Waves from "./Waves.jsx";

/** Golvende overgang tussen twee secties; de banden rijzen op als je ernaartoe scrolt. */
export default function Divider({ from, to, t1, t2, s = 1 }) {
  const root = useRef(null);
  useGSAP(
    () => {
      gsap.from(root.current.querySelectorAll(".wave"), {
        yPercent: 40, duration: 1.6, ease: "expo.out", stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: "top 95%", once: true },
      });
    },
    { scope: root }
  );
  return (
    <div className="wdiv" style={{ background: from }} ref={root}>
      <Waves layers={dividerLayers(t1, t2, to, s)} W={960} H={150} />
    </div>
  );
}
