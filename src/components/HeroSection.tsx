import Link from 'next/link'
import React from 'react'
import { Spotlight } from './ui/Spotlight'
import { Button } from "./ui/moving-border";

const HeroSection = () => {
  return (
    <div className='h-auto md:h-[40rem] w-full rounded-md flex flex-col items-center justify-center relative
    overflow-hidden mx-auto py-10 md:py-8 '>
       <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-90"
        fill="white"
      />
        <div className='p-4 relative z-10 w-full text-center'>
            <h1 className='mt-20 md:mt-0 text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400'>  Master the art of music</h1>
            <p className='mt-4 font-normal text-base md:text-lg text-neutral-300 max-w-lg mx-auto'>it’s about expressing emotions, telling stories, and connecting with others through sound. True mastery comes from consistent practice, a deep understanding of technique and theory, and the courage to experiment and innovate.</p>
            <div className='mt-8'>
                <Link href={'/courses'}> <Button borderRadius='1.75rem' className='bg-black text-lg'>Explore Now</Button></Link>
            </div>

        </div>
    </div>
  )
}

export default HeroSection