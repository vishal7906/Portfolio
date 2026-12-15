import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Footer from "./components/sections/Footer";
import Hero from "./components/sections/Hero";
import LenisWrapper from "./components/LenisWrapper";
import LoadScreen from "./components/LoadScreen";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Nav from "./components/sections/Nav";
import About from "./components/sections/About";
import Blogs from "./components/sections/Blogs";

function App() {
  const { hash, key } = useLocation();
  // The load screen greets a fresh visit. Arriving from another page of the
  // site (an app page's "All work", or Back) skips it: the router only gives
  // the first page it loads the "default" key.
  const [skipIntro] = useState(key !== "default");
  const [end, setEnd] = useState(skipIntro);
  const [loaderAnimComplete, setLoaderAnimComplete] = useState(skipIntro);

  useEffect(() => {
    if (!end) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [end]);

  function handleChangeEnd(b: boolean) {
    setEnd(b);
  }

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (!end) {
      timer = setTimeout(() => {
        handleChangeEnd(true);
      }, 3000);
    }

    return () => {
      clearTimeout(timer);
    };
  }, [end]);

  // The load screen's star is a window onto the hero behind it, so hold the
  // page at the top while it plays: the browser would otherwise put a reload
  // back where it was, or jump to a #section in the address, and the star
  // would show that section instead. It can do so late, after the page has
  // loaded, so pin the top again then. A linked section is scrolled to once
  // the load screen ends (below).
  useEffect(() => {
    if (skipIntro) return;
    const restoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    const toTop = () => window.scrollTo({ top: 0, left: 0 });
    toTop();
    window.addEventListener("load", toTop);
    return () => {
      history.scrollRestoration = restoration;
      window.removeEventListener("load", toTop);
    };
  }, [skipIntro]);

  // Arriving with a section in the address (e.g. /#projects from an app
  // page): scroll is locked while the load screen plays, so go to the
  // section once it ends, a frame after smooth scrolling has mounted.
  useEffect(() => {
    if (!end || !hash) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [end, hash]);

  return (
    <div>
      {!loaderAnimComplete && (
        <LoadScreen
          end={end}
          unMountLoader={() => {
            setLoaderAnimComplete(true);
          }}
        />
      )}

      <LenisWrapper end={end}>
        <div id="home" />
        <Nav />
        <Hero end={end} />
        <About />
        <Projects />
        <Skills />
        <Blogs />
        <Footer />
      </LenisWrapper>
    </div>
  );
}

export default App;
