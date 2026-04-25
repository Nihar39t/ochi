import React, { useState } from 'react'

function Featured() {

  const [hoveredRow1, setHoveredRow1] = useState(null);
  const [hoveredRow2, setHoveredRow2] = useState(null);

  const projects = [
    {
      title: "FYDE",
      img: "https://ochi.design/wp-content/uploads/2025/02/Fyde_Front-1-1326x1101.png",
      tags: ["Brand Identity", "Pitch Deck"]
    },
    {
      title: "VISE",
      img: "https://ochi.design/wp-content/uploads/2025/02/Vise_Front-1-1326x1101.png",
      tags: ["Agency", "Company"]
    },
    {
      title: "SALIENCE LABS",
      img: "https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png",
      tags: ["AI", "Product"]
    },
    {
      title: "MEDALLIA EXPERIENCE",
      img: "https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png",
      tags: ["Conference", "Product Launch"]
    }
  ];

  const renderRow = (items, hovered, setHovered, textSize) => (
    <div className="relative w-full flex gap-10 mt-10">

      {/* CENTER TEXT */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">

        <div className="relative overflow-hidden">

          {/* WAVE */}
          <span className={`absolute inset-0 text-[#CDEA68] 
            ${hovered ? "translate-y-0" : "translate-y-full"}
            transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
            z-0
          `}></span>

          {/* TEXT */}
          <h1 className={`relative z-10 flex ${textSize} font-bold text-[8vw] tracking-tight text-[#CDEA68] px-6 py-2`}>
            {hovered?.split("").map((char, i) => (
              <span
                key={i}
                className={`inline-block transition-all duration-500
                ${hovered ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {char}
              </span>
            ))}
          </h1>

        </div>
      </div>

      {/* CARDS */}
      {items.map((project) => (
        <div
          key={project.title}
          onMouseEnter={() => setHovered(project.title)}
          onMouseLeave={() => setHovered(null)}
          className="w-1/2"
        >

          {/* LABEL */}
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-[#CDEA68] rounded-full"></div>
            <p className="text-xl uppercase">{project.title}</p>
          </div>

          {/* IMAGE */}
          <div className="relative h-[75vh] overflow-hidden rounded-xl">
            <img
              className={`w-full h-full object-cover 
              transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
              ${hovered === project.title ? "scale-110" : "scale-100"}`}
              src={project.img}
              alt=""
            />
          </div>

          {/* BUTTONS */}
          <div className="flex gap-3 mt-5 flex-wrap">
            {project.tags.map((tag, i) => (
              <button
                key={i}
                className="relative overflow-hidden px-5 py-2 border border-zinc-500 rounded-full text-sm uppercase group"
              >
                <span className="absolute inset-0 bg-[#CDEA68] translate-y-full group-hover:translate-y-0 transition-all duration-500"></span>
                <span className="relative z-10 group-hover:text-black transition">
                  {tag}
                </span>
              </button>
            ))}
          </div>

        </div>
      ))}

    </div>
  );

  return (
    <div className='w-full py-20 bg-[#F5F5F0] text-black'>
      
      {/* Heading */}
      <div className='w-full px-20 border-b border-zinc-700 pb-20'>
        <h1 className='text-7xl tracking-tight'>
          Featured projects
        </h1>
      </div>

      <div className="px-20">
        {renderRow(projects.slice(0,2), hoveredRow1, setHoveredRow1, "text-8xl")}
        {renderRow(projects.slice(2,4), hoveredRow2, setHoveredRow2, "text-6xl")}
      </div>

    </div>
  )
}

export default Featured