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
        lerp: 0.08,
        multiplier: 1,
        class: "is-reveal",
      });

      // update after load
      setTimeout(() => {
        locoRef.current.update();
      }, 800);

      // make globally available (for Navbar)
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

          {/* ✅ Add IDs for navigation */}
          <section id="home" data-scroll-section>
            <LandingPage />
          </section>

          <section id="marquee" data-scroll-section>
            <Marquee />
          </section>

          <section id="about" data-scroll-section>
            <About />
          </section>

          <section id="eyes" data-scroll-section>
            <Eyes />
          </section>

          <section id="featured" data-scroll-section>
            <Featured />
          </section>

          <section id="cards" data-scroll-section>
            <Cards />
          </section>

          <section id="footer" data-scroll-section>
            <Footer />
          </section>

        </div>
      )}
    </>
  );
}

export default App;