import { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger } from "../lib/gsap.js";
import { scrollTo } from "../lib/scroll.js";
import Logo from "./Logo.jsx";

const links = [["Werk", "#werk"], ["Over", "#over"], ["Contact", "#contact"]];

function Time() {
  const [t, setT] = useState("");
  useGSAP(() => {
    const tick = () =>
      setT(new Intl.DateTimeFormat("nl-NL", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam" }).format(new Date()));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  });
  return <span className="hdr__time">Amsterdam {t}</span>;
}

export default function Header() {
  const root = useRef(null);

  useGSAP(
    () => {
      // verbergen bij omlaag scrollen, tonen bij omhoog
      const show = gsap.to(root.current, { yPercent: -120, paused: true, duration: 0.5, ease: "power3.inOut" });
      ScrollTrigger.create({
        start: 0, end: "max",
        onUpdate: (s) => (s.direction === 1 && s.scroll() > 200 ? show.play() : show.reverse()),
      });
      gsap.to(".hdr__bar", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.2 } });
    },
    { scope: root }
  );

  return (
    <header className="hdr" ref={root}>
      <a href="#top" className="hdr__logo" data-cursor="Home" onClick={(e) => { e.preventDefault(); scrollTo(0); }} aria-label="Naar boven">
        <Logo />
      </a>
      <nav className="hdr__nav">
        {links.map(([l, h]) => (
          <a key={h} href={h} className="roll" onClick={(e) => { e.preventDefault(); scrollTo(h); }}>
            <span>{l}</span><span aria-hidden="true">{l}</span>
          </a>
        ))}
      </nav>
      <Time />
      <i className="hdr__bar" />
    </header>
  );
}
