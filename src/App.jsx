import { useEffect, useState } from "react";
import { ScrollTrigger } from "./lib/gsap.js";
import { initScroll, getScroll } from "./lib/scroll.js";
import Loader from "./components/Loader.jsx";
import Cursor from "./components/Cursor.jsx";
import Grain from "./components/Grain.jsx";
import Header from "./components/Header.jsx";
import Timeline from "./components/Timeline.jsx";
import Hero from "./components/Hero.jsx";
import Reel from "./components/Reel.jsx";
import Strip from "./components/Strip.jsx";
import Work from "./components/Work.jsx";
import Process from "./components/Process.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initScroll().stop();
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
      <Grain />
      <Cursor />
      <Header />
      <Timeline />
      <main>
        <Hero ready={ready} />
        <Reel />
        <Strip />
        <Work />
        <Process />
        <About />
        <Contact />
      </main>
    </>
  );
}
