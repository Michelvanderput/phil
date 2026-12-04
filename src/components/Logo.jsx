import { useRef } from "react";
import { gsap, useGSAP, Draggable, reduceMotion, isCoarse } from "../lib/gsap.js";
import { logoTextures } from "../lib/texture.js";

const BURST = ["#e22cf0", "#f4ffe9", "#4cb848", "#c58bef", "#2b1fb0", "#e22cf0"];

/**
 * Het Phil-teken, een levend mascotje.
 * - lens volgt de pointer, kop kantelt, knippert, kijkt rond als niemand beweegt
 * - ademt, de korrelrand "kookt", de lenskap trekt soms in en uit
 * - klik: hupje + confetti-burst; `draggable`: pak hem vast en gooi hem rond (hij schrikt)
 * Kleuren via CSS: --logo-body, --logo-sclera, --logo-iris, --logo-core.
 */
export default function Logo({ className = "", wander = false, intro = false, draggable = false }) {
  const ref = useRef(null);
  const tex = logoTextures();

  useGSAP(
    () => {
      const svg = ref.current;
      const q = (s) => svg.querySelector(s);
      const breath = q(".breath"), sym = q(".sym"), ring = q(".ring"), core = q(".core"), cone = q(".cone");
      const bodyImg = q(".tx-body"), coneImg = q(".tx-cone");
      const dots = gsap.utils.toArray(".burst circle", svg);
      const eyes = [ring, core];

      gsap.set(eyes, { svgOrigin: "125 100" });
      gsap.set(sym, { svgOrigin: "128 170" });
      gsap.set(breath, { svgOrigin: "128 208" });
      gsap.set(cone, { svgOrigin: "167 100" });

      const dur = reduceMotion ? 0.05 : 0.45;
      const qt = (t, p, m = 1) => gsap.quickTo(t, p, { duration: dur * m, ease: "power3.out" });
      const rx = qt(ring, "x"), ry = qt(ring, "y");
      const cx = qt(core, "x", 0.9), cy = qt(core, "y", 0.9);
      const rot = qt(sym, "rotation", 1.3), crot = qt(cone, "rotation", 1.3), sx = qt(sym, "x", 1.3);

      let last = [innerWidth / 2, innerHeight / 2], scared = false;
      function look(px, py) {
        last = [px, py];
        const r = svg.getBoundingClientRect();
        const s = r.width / 240;
        const lx = r.left + 117 * s, ly = r.top + 92 * s;
        const dx = px - lx, dy = py - ly;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / (Math.max(r.width, 160) * 0.6));
        const nx = (dx / d) * k, ny = (dy / d) * k;
        rx(nx * 7); ry(ny * 7);
        cx(nx * 10.5); cy(ny * 10.5);
        rot(nx * 4); crot(-nx * 5 + ny * 3); sx(nx * 4);
      }

      let idle, wanderT, dead = false, blinkT, twitchT;
      const wanderStep = () => {
        look(gsap.utils.random(innerWidth * 0.05, innerWidth * 0.95), gsap.utils.random(innerHeight * 0.05, innerHeight * 0.95));
        wanderT = gsap.delayedCall(gsap.utils.random(0.8, 1.9), wanderStep);
      };
      const activity = () => {
        wanderT?.kill(); idle?.kill();
        if (wander && !reduceMotion) idle = gsap.delayedCall(2.6, wanderStep);
      };

      const blink = () =>
        gsap.timeline()
          .to(eyes, { scaleY: 0.08, duration: 0.07, ease: "power1.in" })
          .to(eyes, { scaleY: 1, duration: 0.16, ease: "power2.out" });
      const loopBlink = () => {
        blinkT = gsap.delayedCall(gsap.utils.random(2.5, 5.5), () => {
          if (dead) return;
          if (!reduceMotion && !scared) (Math.random() < 0.18 ? doubleBlink : blink)();
          loopBlink();
        });
      };
      const doubleBlink = () => gsap.timeline().add(blink()).add(blink(), 0.3);

      // lenskap trekt in/uit alsof hij scherpstelt
      const loopTwitch = () => {
        twitchT = gsap.delayedCall(gsap.utils.random(3, 7), () => {
          if (dead) return;
          if (!reduceMotion) gsap.timeline()
            .to(cone, { scaleX: 1.14, duration: 0.12, ease: "power2.out" })
            .to(cone, { scaleX: 0.93, duration: 0.12 })
            .to(cone, { scaleX: 1, duration: 0.5, ease: "elastic.out(1,.4)" });
          loopTwitch();
        });
      };

      const shutter = () =>
        gsap.timeline()
          .to(sym, { scaleX: 1.04, scaleY: 0.95, duration: 0.06, ease: "power2.out" }, 0)
          .to(sym, { scaleX: 1, scaleY: 1, duration: 0.5, ease: "elastic.out(1,.35)" }, 0.06)
          .to(eyes, { scale: 0.55, duration: 0.06, ease: "power2.in" }, 0)
          .to(eyes, { scale: 1, duration: 0.5, ease: "elastic.out(1,.45)" }, 0.06);

      // klik op het logo: hupje + burst
      const burst = () => {
        gsap.timeline()
          .to(sym, { y: -22, scaleY: 1.1, scaleX: 0.94, duration: 0.18, ease: "power2.out" })
          .to(sym, { y: 0, scaleY: 0.88, scaleX: 1.1, duration: 0.16, ease: "power2.in" })
          .to(sym, { scaleY: 1, scaleX: 1, duration: 0.7, ease: "elastic.out(1,.3)" });
        dots.forEach((d, i) => {
          const a = (i / dots.length) * Math.PI * 2 + gsap.utils.random(-0.3, 0.3), dist = gsap.utils.random(55, 105);
          gsap.fromTo(d, { x: 0, y: 0, scale: 0, opacity: 1 }, {
            x: Math.cos(a) * dist, y: Math.sin(a) * dist - 12, scale: gsap.utils.random(0.8, 1.7), duration: gsap.utils.random(0.55, 0.9), ease: "power3.out",
            onComplete: () => gsap.to(d, { opacity: 0, scale: 0, duration: 0.25 }),
          });
        });
      };

      const onMove = (e) => { if (!scared) look(e.clientX, e.clientY); activity(); };
      const onDown = (e) => {
        look(e.clientX, e.clientY); activity();
        if (reduceMotion) return;
        if (e.target.closest?.("svg") === svg) burst(); else shutter();
      };
      const onScroll = () => look(...last);
      const onEnter = () => !reduceMotion && gsap.to(sym, { scale: 1.05, duration: 0.6, ease: "elastic.out(1,.4)", overwrite: "auto" });
      const onLeave = () => !reduceMotion && gsap.to(sym, { scale: 1, duration: 0.6, ease: "elastic.out(1,.4)", overwrite: "auto" });
      addEventListener("pointermove", onMove, { passive: true });
      addEventListener("pointerdown", onDown);
      addEventListener("scroll", onScroll, { passive: true });
      svg.addEventListener("pointerenter", onEnter);
      svg.addEventListener("pointerleave", onLeave);
      loopBlink(); loopTwitch();

      // ademhaling
      let breathTw;
      if (!reduceMotion) breathTw = gsap.to(breath, { scaleY: 1.025, scaleX: 0.988, duration: 1.7, ease: "sine.inOut", yoyo: true, repeat: -1 });

      // korrel-"boil": drie varianten van de randkorrel, 7 fps, alleen als het logo in beeld is
      let f = 0, lastT = 0;
      const boil = (t) => {
        if (t - lastT < 0.14 || reduceMotion) return;
        const r = svg.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        lastT = t; f = (f + 1) % 3;
        bodyImg.setAttribute("href", tex.body[f]); coneImg.setAttribute("href", tex.cone[f]);
      };
      gsap.ticker.add(boil);

      // vastpakken en gooien (alleen met muis)
      let drag, home;
      if (draggable && !isCoarse && !reduceMotion) {
        const arena = svg.closest(".hero, .contact") || document.body;
        drag = Draggable.create(svg, {
          type: "x,y", inertia: true, bounds: arena, edgeResistance: 0.7, minimumMovement: 4,
          onPress() {
            home?.kill(); scared = true;
            gsap.to(core, { scale: 0.45, duration: 0.15 });
            gsap.to(ring, { scale: 1.14, duration: 0.15 });
            gsap.to([ring, core], { x: 0, y: 0, duration: 0.2 });
          },
          onDrag() {
            gsap.to(svg, { rotation: gsap.utils.clamp(-20, 20, this.deltaX * 1.6), duration: 0.25, overwrite: "auto" });
            gsap.to(sym, { skewX: gsap.utils.clamp(-8, 8, -this.deltaX * 0.5), duration: 0.2, overwrite: "auto" });
          },
          onThrowUpdate() {
            gsap.to(svg, { rotation: gsap.utils.clamp(-25, 25, this.deltaX * 1.2), duration: 0.2, overwrite: "auto" });
          },
          onRelease() {
            gsap.to(core, { scale: 1, duration: 0.6, ease: "elastic.out(1,.4)" });
            gsap.to(ring, { scale: 1, duration: 0.6, ease: "elastic.out(1,.4)" });
            gsap.to(sym, { skewX: 0, duration: 0.8, ease: "elastic.out(1,.3)" });
            gsap.fromTo(sym, { scaleX: 1.14, scaleY: 0.88 }, { scaleX: 1, scaleY: 1, duration: 0.9, ease: "elastic.out(1,.3)" });
            scared = false;
            home?.kill();
            home = gsap.delayedCall(1.4, () => gsap.to(svg, { x: 0, y: 0, rotation: 0, duration: 1.6, ease: "elastic.out(1,.45)" }));
          },
        })[0];
      }

      if (intro) {
        const w = innerWidth, h = innerHeight;
        gsap.delayedCall(0.4, () => look(w * 0.2, h * 0.3));
        gsap.delayedCall(1.0, () => look(w * 0.8, h * 0.35));
        gsap.delayedCall(1.7, () => look(w * 0.5, h * 0.85));
        gsap.delayedCall(2.5, () => look(w * 0.5, h * 0.45));
      }
      if (wander && !reduceMotion) idle = gsap.delayedCall(intro ? 4.5 : 2.6, wanderStep);

      return () => {
        dead = true;
        blinkT?.kill(); twitchT?.kill(); idle?.kill(); wanderT?.kill(); home?.kill(); breathTw?.kill(); drag?.kill();
        gsap.ticker.remove(boil);
        removeEventListener("pointermove", onMove);
        removeEventListener("pointerdown", onDown);
        removeEventListener("scroll", onScroll);
        svg.removeEventListener("pointerenter", onEnter);
        svg.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: ref }
  );

  return (
    <svg ref={ref} className={`logo ${className}`} viewBox="8 8 240 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Phil mark, a camera-P whose lens follows you">
      <g className="breath">
        <g className="sym">
          <path fill="var(--logo-body)" fillRule="evenodd" d="M49 56A8 8 0 0 1 57 48H149A20 20 0 0 1 169 68V132A20 20 0 0 1 149 152H97V200A8 8 0 0 1 89 208H57A8 8 0 0 1 49 200Z M147 100A22 22 0 1 0 103 100A22 22 0 1 0 147 100Z" />
          <image className="tx-body" href={tex.body[0]} x="49" y="48" width="120" height="160" style={{ imageRendering: "pixelated" }} />
          <g className="cone">
            <path fill="var(--logo-body)" d="M167 84A8 8 0 0 1 170.76 77.22L194.76 62.22A8 8 0 0 1 207 69L207 131A8 8 0 0 1 194.76 137.78L170.76 122.78A8 8 0 0 1 167 116Z" />
            <image className="tx-cone" href={tex.cone[0]} x="166" y="60" width="44" height="80" style={{ imageRendering: "pixelated" }} />
          </g>
          <circle cx="125" cy="100" r="22" fill="var(--logo-sclera)" />
          <circle className="ring" cx="125" cy="100" r="14" fill="var(--logo-iris)" />
          <circle className="core" cx="125" cy="100" r="6" fill="var(--logo-core)" />
          <g className="burst" transform="translate(125 100)" pointerEvents="none">
            {BURST.concat(BURST).map((c, i) => <circle key={i} r="4" fill={c} opacity="0" />)}
          </g>
        </g>
      </g>
    </svg>
  );
}
