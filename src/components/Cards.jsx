import React from 'react'
import { FaArrowUpLong, FaStar } from "react-icons/fa6";

function Cards() {
  return (
    <div className='w-full h-screen bg-[#F5F5F0] flex items-center px-32 gap-6'>

      {/* LEFT CARD */}
      <div className='w-1/2 h-[55vh]'>
        <div className='relative w-full h-full bg-[#004D43] rounded-2xl flex items-center justify-center'>

          <h1 className='text-[#CDEA68] text-7xl font-semibold'>
            ochi
          </h1>

          {/* BUTTON WITH ARROW */}
          <button className='group flex items-center gap-3 absolute bottom-6 left-6 px-5 py-2 border border-[#CDEA68] rounded-full text-sm text-[#CDEA68] overflow-hidden'>

            {/* WAVE */}
            <span className='absolute inset-0 bg-[#CDEA68] translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'></span>

            {/* TEXT */}
            <span className='relative z-10 group-hover:text-black transition'>
              ©2019–2025
            </span>

            {/* ARROW */}
            <span className='relative z-10 rotate-45 group-hover:text-black transition'>
              <FaArrowUpLong />
            </span>

          </button>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className='w-1/2 h-[55vh] flex gap-6'>

        {/* CLUTCH CARD */}
        <div className='relative w-1/2 h-full bg-[#1f1f1f] rounded-2xl flex flex-col items-center justify-center text-white'>

          <h1 className='text-4xl font-semibold'>Clutch</h1>

          {/* STARS USING ICONS */}
          <div className='flex gap-1 mt-3 text-[#CDEA68] text-lg'>
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>

          {/* BUTTON */}
          <button className='group flex items-center gap-3 absolute bottom-6 px-5 py-2 border border-zinc-500 rounded-full text-sm uppercase overflow-hidden'>

            <span className='absolute inset-0 bg-[#CDEA68] translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'></span>

            <span className='relative z-10 group-hover:text-black transition'>
              rating 5.0 on clutch
            </span>

            {/* ARROW */}
            <span className='relative z-10 rotate-45 group-hover:text-black transition'>
              <FaArrowUpLong />
            </span>

          </button>

        </div>

        {/* BADGE CARD */}
        <div className='relative w-1/2 h-full bg-[#1f1f1f] rounded-2xl flex items-center justify-center'>

          <img
            className='w-24 opacity-90'
            src='https://ochi.design/wp-content/uploads/2022/04/logo003.png'
            alt=''
          />

          {/* BUTTON */}
          <button className='group text-white flex items-center gap-3 absolute bottom-6 px-5 py-2 border border-zinc-500 rounded-full text-sm uppercase overflow-hidden'>

            <span className='absolute inset-0 bg-[#CDEA68] translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'></span>

            <span className='relative z-10 group-hover:text-black transition'>
              bussiness bootcamp alumin
            </span>

            {/* ARROW */}
            <span className='relative z-10 rotate-45 group-hover:text-black transition'>
              <FaArrowUpLong />
            </span>

          </button>


        </div>

      </div>

    </div>
  )
}

export default Cards