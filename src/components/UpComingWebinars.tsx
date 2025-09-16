'use client'
import Link from 'next/link'
import React from 'react'
import { HoverEffect } from "./ui/card-hover-effect";

const webinars = [
  {
    title: "Understanding Music Theory",
    description: "Learn the building blocks of music — scales, chords, and harmony — to strengthen your foundation as a musician.",
    slug: "understanding-music-theory",
    isFeatured: true
  },
  {
    title: "Mastering Guitar Techniques",
    description: "From fingerstyle to strumming patterns, explore techniques that will take your guitar playing to the next level.",
    slug: "mastering-guitar-techniques",
    isFeatured: true
  },
  {
    title: "The Art of Vocal Training",
    description: "Discover exercises and methods to improve your pitch, breathing, and stage presence as a vocalist.",
    slug: "the-art-of-vocal-training",
    isFeatured: true
  },
  {
    title: "Piano Improvisation Essentials",
    description: "Develop creativity at the piano by learning how to improvise melodies and harmonies with confidence.",
    slug: "piano-improvisation-essentials",
    isFeatured: true
  }
];


const UpComingWebinars = () => {
  return (
    <div className='p-12 bg-black'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
            <div className='text-center'>
                <h2 className='text-base text-neutral-300 font-semibold tracking-wide uppercase'>Featured Webinars</h2>
                <p className='mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-300 sm:text-4xl'>Enhance Your Musical Journey</p>
            </div>
            <div className='mt-10'>
                <HoverEffect items={webinars.map(webinar=>(
                    {
                        title:webinar.title,
                        description:webinar.description,
                        link:webinar.slug,
                    }
                ))}/>
            </div>
            <div className="mt-20 text-center">
      <button className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
        <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
        <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-3 py-1 text-sm font-medium text-white backdrop-blur-3xl">
          <Link href={"/courses"}> View All Webinars</Link>
        </span>
      </button>
      </div>

        </div>
    </div>
  )
}

export default UpComingWebinars