import React from 'react'
import Navbar from '../component/Navbar'
import image1 from '../assets/Vector (4).svg'
import Hero from '../component/Hero'
import Fetchh from './Fetchh'
import Service from './Service'

function Home() {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <div className='flex justify-center gap-[200px] bg-black pt-[30px]'>
        <div className='mt-[70px]'>
          <span className='font-bold text-[60px] text-white'>
            Make your <br /> business <br /> 
            <span className='text-[#55E6A5]'>more powerful</span> <br /> with us
          </span>

          <p className='mt-[30px] text-white'>
            Lorem Ipsum is a dummy text used in the printing and <br />
            typesetting industry. It has been the industry's standard <br />
            placeholder text since the 1500s, originating from a scrambled <br />
            version of a work by the Roman philosopher Cicero. <br />
            Lorem Ipsum You can easily generate Lorem Ipsum text in
          </p>

          <button className='w-[150px] mt-[30px] border rounded-[5px] h-[40px]'>
            View more
          </button>
        </div>

        <div className='mt-[70px]'>
          <img src={image1} alt="" className='w-[500px] h-[500px]' />
        </div>
      </div>

      <Hero />
      <Fetchh />

      {/* Service Section */}
      <section id="service" className="min-h-screen bg-gray-100 scroll-mt-[80px]">
        <Service />
      </section>
    </div>
  )
}

export default Home
