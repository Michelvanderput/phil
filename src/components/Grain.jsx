import { useRef } from "react";
import { gsap, useGSAP, reduceMotion } from "../lib/gsap.js";

/** Filmkorrel over de hele pagina: een noise-tegel die in stapjes verspringt. */
export default function Grain() {
  const ref = useRef(null);

  useGSAP(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 220;
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(220, 220);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = Math.random() * 70;
    }
    ctx.putImageData(img, 0, 0);
    ref.current.style.backgroundImage = `url(${c.toDataURL()})`;
    if (reduceMotion) return;
    let last = 0;
    const tick = (t) => {
      if (t - last < 0.09) return;
      last = t;
      ref.current.style.backgroundPosition = `${Math.random() * 220}px ${Math.random() * 220}px`;
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  });

  return <div className="grain" ref={ref} aria-hidden="true" />;
}
