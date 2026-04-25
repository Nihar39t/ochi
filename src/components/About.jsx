import React from 'react';

function About() {
  return (
    <div className='w-full bg-[#CDEA68] text-black rounded-tl-3xl rounded-tr-3xl -mt-10 relative z-10'>

      {/* TOP TEXT */}
      <div className="px-20 pt-20 pb-10 border-b border-[#a1b562]">

        <h1 className="text-[4vw] leading-[4.5vw] tracking-tight font-['Neue_Montreal']">
          We craft category-defining presentations, brand identities, and digital experiences that drive funding, sales, and market leadership.
        </h1>

        {/* LOWER TEXT GRID */}
        <div className="flex justify-between mt-16 text-sm">

          <div className="w-1/3">
            <p>What you can expect:</p>
          </div>

          <div className="w-1/3 space-y-6">
            <p>
              We don't just make slides. We shape strategy, storytelling, design scalable brand systems, and build presentations that make people say: "I want in!"
            </p>

            <p>
              Our clients make the world go round – from deep tech, aerospace and robotics to music festivals and Michelin-starred restaurants.
            </p>

            <p>
              Since 2019, we've been the go-to partner for Yahoo, Medallia, Uber, Lexus, Salience Labs, Trawa and AllThingsGo.
            </p>
          </div>

          <div className="w-1/6">
            <p className="mb-5">S:</p>
            <ul className="space-y-2 underline">
              <li>Instagram</li>
              <li>Behance</li>
              <li>Facebook</li>
              <li>Linkedin</li>
            </ul>
          </div>

        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="flex px-20 py-16 gap-10">

        {/* LEFT */}
        <div className="w-1/2">
          <h1 className="text-7xl mb-10">How we can help:</h1>

          <button className="group relative flex items-center gap-10 uppercase px-10 py-5 bg-zinc-900 rounded-full text-white overflow-hidden">
            
            <span className="absolute inset-0 bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"></span>

            <span className="relative z-10 group-hover:text-black transition">
              Read More
            </span>

            <div className="relative z-10 w-2 h-2 bg-white rounded-full group-hover:bg-black transition"></div>

          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-1/2 h-[70vh] rounded-3xl overflow-hidden group cursor-pointer">
          
          <img
            src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-1326x939.jpg"
            alt="about"
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
          />

        </div>

      </div>

    </div>
  );
}

export default About;