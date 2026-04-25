import React from 'react'

function Footer() {
  return (
    <div className='flex w-full min-h-screen bg-[#F5F5F0] p-20 font-[Oswald] text-black'>
        
        {/* LEFT SIDE: Massive Text & Logo */}
        <div className='w-1/2 flex flex-col justify-between'>
            <div className='heading'>
                <h1 className='text-[9.5vw] font-bold uppercase leading-none tracking-tighter'>
                    Eye-
                </h1>
                <h1 className='text-[9.5vw] font-bold uppercase leading-none tracking-tighter'>
                    Opening
                </h1>
            </div>
            
            <div className="flex flex-col items-start gap-5">
                {/* Ochi Logo SVG */}
                <svg xmlns="http://www.w3.org/2000/svg" width="150" height="60" viewBox="0 0 101 42" fill="none">
                    <path 
                    d="M13.802 14.071C5.933 14.243-.064 20.43.001 28.201c.057 7.125 6.421 14.147 14.99 13.532 6.773-.485 12.927-6.327 12.858-13.911-.069-7.584-6.54-13.907-14.047-13.75zm.08 21.74c-4.243 0-7.712-3.628-7.697-8.02a7.722 7.722 0 014.751-7.276 7.73 7.73 0 0110.701 7.322c.023 4.327-3.526 7.981-7.766 7.974h.012zm74.224 5.308h6.05v-26.44h-6.05v26.44zM94.941 0v8.363h5.402c.199 0 .382 0 .657-.027V0h-6.059zM44.277 35.81c-4.244 0-7.713-3.627-7.697-8.018a7.854 7.854 0 017.708-7.767 7.704 7.704 0 016.113 3.085l5.802-2.291c-2.494-4.109-7.014-6.874-12.018-6.755-7.87.172-13.867 6.358-13.802 14.129.058 7.125 6.422 14.147 14.99 13.533a14.137 14.137 0 0011.159-7.19l-5.677-2.525a7.757 7.757 0 01-6.578 3.8zM73.52 13.98a9.132 9.132 0 00-8.08 4.494V0h-6.112v41.096h6.112V26.104c0-4.33 1.7-7.5 5.834-7.5 5.325 0 5.348 5.587 5.348 8.783v13.751h6.18c0-.18.031-.317.031-.458 0-5.136.065-10.269-.023-15.405-.057-3.558-.745-11.295-9.29-11.295z" 
                    fill="#CDEA68"/>
                </svg>
                <p className="text-lg opacity-60">Website by nih@r</p>
            </div>
        </div>

        {/* RIGHT SIDE: Columns */}
        <div className='w-1/2 h-full flex flex-col justify-between pl-20'>
            
            <div>
                <h1 className='text-[5vw] font-semibold uppercase leading-none mb-12 border-b border-white/20 pb-5'>
                    Presentations
                </h1>
                
                <div className='flex gap-20 mt-10'>
                    {/* Column 1: Socials */}
                    <div className='flex flex-col gap-4'>
                        <h3 className='text-sm uppercase tracking-wider font-bold text-zinc-400'>Socials</h3>
                        <a href="#" className='opacity-90 hover:text-[#CDEA68] transition-colors'>Instagram</a>
                        <a href="#" className='opacity-90 hover:text-[#CDEA68] transition-colors'>Behance</a>
                        <a href="#" className='opacity-90 hover:text-[#CDEA68] transition-colors'>Facebook</a>
                        <a href="#" className='opacity-90 hover:text-[#CDEA68] transition-colors'>Linkedin</a>
                    </div>

                    {/* Column 2: Address */}
                    <div className='flex flex-col gap-4'>
                        <h3 className='text-sm uppercase tracking-wider font-bold text-zinc-400'>Address</h3>
                        <p className='opacity-90 leading-7 max-w-[200px]'>
                            202-1965 W 4th Ave<br/>
                            Vancouver, Canada<br/>
                            30 Chukarina St<br/>
                            Lviv, Ukraine
                        </p>
                    </div>

                    {/* Column 3: Email & Menu */}
                    <div className='flex flex-col gap-8'>
                        <div>
                            <h3 className='text-xl uppercase tracking-wider font-bold text-zinc-400'>Email</h3>
                            <a href="mailto:@ochi.design" className='text-lg opacity-90 hover:text-[#CDEA68] transition-colors'>@ochi.design</a>
                        </div>
                        <div>
                            <h3 className='text-xl uppercase tracking-wider font-bold text-zinc-400'>Menu</h3>
                            <ul className='flex flex-col gap-3 text-sm opacity-90'>
                                <li className='hover:translate-x-2 transition-transform cursor-pointer'>Home</li>
                                <li className='hover:translate-x-2 transition-transform cursor-pointer'>Services</li>
                                <li className='hover:translate-x-2 transition-transform cursor-pointer'>Our work</li>
                                <li className='hover:translate-x-2 transition-transform cursor-pointer'>About us</li>
                                <li className='hover:translate-x-2 transition-transform cursor-pointer'>Insights</li>
                                <li className='hover:translate-x-2 transition-transform cursor-pointer'>Contact us</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/20 pt-6 flex justify-between items-center mt-10">
                <span className="opacity-50 text-lg">© 2026 Ochi Clone.</span>
            </div>

        </div>
    </div>
  )
}

export default Footer