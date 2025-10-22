import React from 'react'
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css"; // Important for styles
import offerSlides from '../data/offerSlides';
import { ChevronRight } from 'lucide-react';

function Flexbody() {
  return (
    <div className="max-w-6xl mx-auto mt-8 px-4 overflow-hidden ">
      <Splide
        options={{
          type: "loop",
          focus: "center",
          perPage: 3,       // Desktop default
          autoplay: true,
          gap: "1rem",
          pauseOnHover: true,
          speed: 1000,
          arrows: false,
          pagination: false,
          breakpoints: {
            1024: {
              perPage: 2,   // ✅ Tablet me 2
            },
            640: {
              perPage: 1,   // ✅ Mobile me 1
            },
          },
        }}
        aria-label="My React Splide Example"
      >
        {offerSlides.map((slide, idx) => (
          <SplideSlide key={idx}>
            <div className='flex justify-center bg-white py-2 space-x-1'>
              <img src={slide.img} alt="" className='border-r-2 border-gray-400 px-2'/>
              <div className={`py-3 border-l-2 ${slide.color} pl-2`}>
                <span className='text-red-800'>BIG RANGE OF</span>
                <p className='text-black font-bold'>{slide.title}</p>
                <div className='flex space-x-2'>
                  <span className='text-cyan-600 '>{slide.offer} </span>
                  <ChevronRight className='bg-yellow-500 rounded-2xl'/>
                </div>
              </div>
            </div>
          </SplideSlide>
        ))}
      </Splide>
    </div>
  );
}

export default Flexbody;
