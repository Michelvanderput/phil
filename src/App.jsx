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
import Divider from "./components/Divider.jsx";
import { C } from "./lib/palette.js";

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
        <Divider from={C.plum} to={C.night} t1={C.magenta} t2={C.indigo} s={1} />
        <Reel />
        <Strip />
        <Divider from={C.night} to={C.lilac} t1={C.indigo} t2={C.magenta} s={2} />
        <Work />
        <Divider from={C.lilac} to={C.deep} t1={C.magenta} t2={C.violet} s={3} />
        <Process />
        <Divider from={C.deep} to={C.pale} t1={C.violet} t2={C.magenta} s={4} />
        <About />
        <Divider from={C.pale} to={C.plum} t1={C.lilac} t2={C.magenta} s={5} />
        <Contact />
      </main>
    </>
  );
}
