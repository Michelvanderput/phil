import { useEffect, useState } from "react";
import { ScrollTrigger } from "./lib/gsap.js";
import { initScroll, getScroll } from "./lib/scroll.js";
import Loader from "./components/Loader.jsx";
import Cursor from "./components/Cursor.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Work from "./components/Work.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initScroll().stop(); // scroll vergrendeld tijdens de loader
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    const refresh = () => ScrollTrigger.refresh();
    addEventListener("load", refresh);
    return () => removeEventListener("load", refresh);
  }, []);

  const done = () => { setReady(true); getScroll()?.start(); };

  return (
    <>
      <Loader onDone={done} />
      <Cursor />
      <Header />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <Work />
        <About />
        <Contact />
      </main>
    </>
  );
}
