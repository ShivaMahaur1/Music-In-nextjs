'use client'
import React from 'react'
import { BackgroundLines } from '../ui/background-lines'
import { AnimatedTooltip } from './animated-tooltip';

const teamMembers = [
  {
    id: 1,
    name: "Sophia Lee",
    designation: "Violin Instructor",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 2,
    name: "Daniel Carter",
    designation: "Guitar Instructor",
    image: "https://randomuser.me/api/portraits/men/46.jpg"
  },
  {
    id: 3,
    name: "Olivia Smith",
    designation: "Piano Instructor",
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    id: 4,
    name: "Ethan Johnson",
    designation: "Vocal Coach",
    image: "https://randomuser.me/api/portraits/men/71.jpg"
  }
];


const Instructors = () => {
  return (
    <div className='relative h-[40rem] overflow-hidden flex items-center justify-center'>
        <BackgroundLines className="flex items-center justify-center w-full h-full flex-col px-4">
            <h2 className='text-2xl md:text-4xl lg:text-7xl text-white font-bold text-center mb-8'>Meet Our Instructors</h2>
            <p className='text-base md:text-lg text-white text-center mb-4'>Discover the talented professional who will guide your musical journey</p>
            <div className='flex flex-row items-center justify-center mb-10 w-full'>
                <AnimatedTooltip items={teamMembers}/>
            </div>
        </BackgroundLines>
    </div>
  )
}

export default Instructors