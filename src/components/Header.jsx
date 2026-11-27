import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "../lib/gsap.js";
import { scrollTo } from "../lib/scroll.js";
import Logo from "./Logo.jsx";

const links = [["Work", "#werk"], ["Process", "#proces"], ["About", "#over"], ["Contact", "#contact"]];

export default function Header() {
  const root = useRef(null);

  useGSAP(
    () => {
      const hide = gsap.to(root.current, { yPercent: -120, paused: true, duration: 0.5, ease: "power3.inOut" });
      ScrollTrigger.create({
        start: 0, end: "max",
        onUpdate: (s) => (s.direction === 1 && s.scroll() > 200 ? hide.play() : hide.reverse()),
      });
    },
    { scope: root }
  );

  return (
    <header className="hdr" ref={root}>
      <a href="#top" className="hdr__logo" data-cursor="Home" onClick={(e) => { e.preventDefault(); scrollTo(0); }} aria-label="Back to top">
        <Logo />
      </a>
      <nav className="hdr__nav">
        {links.map(([l, h]) => (
          <a key={h} href={h} className="roll" onClick={(e) => { e.preventDefault(); scrollTo(h); }}>
            <span>{l}</span><span aria-hidden="true">{l}</span>
          </a>
        ))}
      </nav>
      <span className="hdr__rec"><i className="rec" />REC <b data-tc>00:00:00</b></span>
    </header>
  );
}
