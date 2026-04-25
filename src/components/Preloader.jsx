import React, { useEffect, useState, useRef } from 'react';

function Preloader({ setLoading }) {
  const [progress, setProgress] = useState(0);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    let startTime = null;
    const duration = 1000; // 2.5 seconds loading time

    // Custom Easing (Exponential Ease Out) for smooth motion
    const easeOutExpo = (x) => {
      return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
    };

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const rawProgress = Math.min(elapsed / duration, 1);
      
      // Calculate eased progress (0 to 1)
      const easedProgress = easeOutExpo(rawProgress);
      
      // Update state
      setProgress(Math.floor(easedProgress * 100));

      if (rawProgress < 1) {
        requestAnimationFrame(animate);
      } else {
        // When loading finishes, trigger the slide-up exit animation
        startExitSequence();
      }
    };

    const startExitSequence = () => {
      setIsAnimatingOut(true);
      
      // Wait for slide-up animation to finish, then unmount
      setTimeout(() => {
        setLoading(false);
      }, 800); // 800ms matches the CSS transition duration
    };

    requestAnimationFrame(animate);
  }, [setLoading]);

  return (
    <div 
      ref={containerRef}
      className={`fixed top-0 left-0 w-full h-screen bg-[#F5F5F0] text-black z-[9999] font-syne select-none overflow-hidden
      transition-transform duration-800 ease-[cubic-bezier(0.76,0,0.24,1)]
      ${isAnimatingOut ? '-translate-y-full' : 'translate-y-0'}`}
    >
      
      {/* ✅ SUBTLE NOISE TEXTURE (For that premium feel) */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none z-0 mix-blend-multiply">
        <svg className="w-full h-full">
          <filter id='noiseFilter'>
            <feTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/>
          </filter>
          <rect width='100%' height='100%' filter='url(#noiseFilter)'/>
        </svg>
      </div>

      {/* ✅ TOP LEFT: Logo (ochi) */}
      <div className='absolute top-8 left-8 md:top-12 md:left-12 z-10'>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tighter uppercase">ochi</h2>
      </div>

      {/* ✅ CENTER: Main Text */}
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-6 md:px-20 text-center leading-[0.9] z-10'>
        <h1 className='text-[10vw] md:text-[8vw] font-bold uppercase tracking-tighter text-zinc-900'>
          We Create<br/>
          Eye-Opening<br/>
          Presentations
        </h1>
      </div>

      {/* ✅ BOTTOM LEFT: Loading Label */}
      <div className='absolute bottom-10 left-10 md:bottom-12 md:left-12 text-sm md:text-lg font-oswald tracking-[0.2em] uppercase text-zinc-500 z-10'>
        Loading:
      </div>

      {/* ✅ BOTTOM RIGHT: Percentage Counter */}
      <div className='absolute bottom-10 right-10 md:bottom-12 md:right-12 text-[12vw] md:text-[8rem] font-oswald leading-none tabular-nums text-zinc-900 z-10'>
        {progress}%
      </div>

    </div>
  );
}

export default Preloader;