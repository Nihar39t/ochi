import React, { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Marquee from './components/Marquee';
import About from './components/About';
import Eyes from './components/Eyes';
import Featured from './components/Featured';
import Cards from './components/Cards';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';

function App() {
  const scrollRef = useRef(null);
  const locoRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loading && scrollRef.current) {
      locoRef.current = new LocomotiveScroll({
        el: scrollRef.current,
        smooth: true,
        lerp: 0.08, // smoothness (lower = smoother)
        multiplier: 1, // scroll speed
        class: "is-reveal",
      });

      // 🔥 update after images/content load
      setTimeout(() => {
        locoRef.current.update();
      }, 800);

      // 🔥 optional: expose scroll globally (for navbar)
      window.locoScroll = locoRef.current;

      return () => {
        if (locoRef.current) locoRef.current.destroy();
      };
    }
  }, [loading]);

  return (
    <>
      {loading ? (
        <Preloader setLoading={setLoading} />
      ) : (
        <div
          id="main-container"
          ref={scrollRef}
          data-scroll-container
          className="w-full min-h-screen bg-[#004D43]"
        >
          <Navbar />

          <section data-scroll-section>
            <LandingPage />
          </section>

          <section data-scroll-section>
            <Marquee />
          </section>

          <section data-scroll-section>
            <About />
          </section>

          <section data-scroll-section>
            <Eyes />
          </section>

          <section data-scroll-section>
            <Featured />
          </section>

          <section data-scroll-section>
            <Cards />
          </section>

          <section data-scroll-section>
            <Footer />
          </section>

        </div>
      )}
    </>
  );
}

export default App;