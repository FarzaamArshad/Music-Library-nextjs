"use client";
import React from 'react'
import { WavyBackground } from './ui/wavy-background'
import { AnimatedTooltip } from './ui/animated-tooltip';

const people = [
  {
    id: 1,
    name: "Ariana Vale",
    designation: "Lead Vocalist",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 2,
    name: "Marcus Reed",
    designation: "Music Producer",
    image:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=800&q=60",
  },
 
    {
    id: 3,
    name: "Sofia Martinez",
    designation: "Classical Pianist",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 4,
    name: "Noah Kingston",
    designation: "DJ & Electronic Artist",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=60",
  },
 
];

function Instructors() {
  return (
    <div className='relative h-[40rem] overflow-hidden flex items-center justify-center'>
      <WavyBackground className='w-full max-w-7xl mx-auto flex flex-col items-center justify-center h-full'>
       <h2 className='text-2xl md:text-4xl lg:text-7xl text-white font-bold text-center mb-8'>Meet our Instructors</h2>
       <p className='text-base md:text-lg text-white text-center mb-4'>Descover the talented professionals who will guide your musical journy</p>
       <div className='flex flex-row items-center justify-center mb-10 w-full'>
       <AnimatedTooltip items={people}/>
       </div>
      </WavyBackground>
    </div>
  )
}

export default Instructors
