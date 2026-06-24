import { motion } from 'framer-motion';
import React from 'react';
import { FaArrowUpLong } from "react-icons/fa6";

function LandingPage() {
  return (
    <div
      data-scroll
      data-scroll-section
      data-scroll-speed="-0.1"
      className="w-full h-screen bg-[#F5F5F0] text-black pt-1"
    >

      {/* Main Heading */}
      <div className='textstructure mt-52 px-20'>
        {["We Create", "Eye Opening", "Presentations"].map((item, index) => {
          return (
            <div key={index} className="masker">
              <div className="w-fit flex items-end overflow-hidden">

                {/* Green block */}
                {index === 1 && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "9vw" }}
                    transition={{ ease: [0.76, 0, 0.24, 1], duration: 1 }}
                    className="h-[6.7vw] rounded-md bg-[#CDEA68]"
                  />
                )}

                <h1 className="pt-[1vw] uppercase text-[8vw] leading-[.9] font-[Oswald] font-bold tracking-tight text-black">
                  {item}
                </h1>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Section */}
      <div className="border-t border-zinc-400 mt-20 flex justify-between items-center py-5 px-20">

        <div className="flex gap-10">
          {[
            "For public and private companies",
            "From the first pitch to IPO",
          ].map((item, index) => (
            <p key={index} className="text-sm text-zinc-600 tracking-tight">
              {item}
            </p>
          ))}
        </div>

        {/* BUTTON GROUP */}
        <div className="flex items-center gap-5">

          {/* TEXT BUTTON */}
          <button className="group relative overflow-hidden px-6 py-2 border border-zinc-500 text-xs uppercase rounded-full">

            {/* WAVE */}
            <span className="absolute inset-0 bg-[#CDEA68] transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"></span>

            {/* TEXT */}
            <span className="relative z-10 group-hover:text-black transition-colors duration-300">
              Start the Project
            </span>
          </button>

          {/* ICON BUTTON */}
          <button className="group relative overflow-hidden w-10 h-10 flex items-center justify-center border border-zinc-500 rounded-full">

            {/* WAVE */}
            <span className="absolute inset-0 bg-[#CDEA68] transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"></span>

            {/* ICON */}
            <span className="relative z-10 rotate-[45deg] group-hover:text-black transition-colors duration-300">
              <FaArrowUpLong />
            </span>
          </button>

        </div>

      </div>

    </div>
  );
}

export default LandingPage;