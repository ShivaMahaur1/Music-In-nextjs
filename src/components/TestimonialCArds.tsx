'use client'
import React from 'react'
import { InfiniteMovingCards } from './ui/infinite-moving-cards';
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote: "The teachers here made learning violin so much easier and fun. I feel more confident with every class!",
    name: "Emily R.",
    title: "Violin Student"
  },
  {
    quote: "I always wanted to play guitar, and now I can! The lessons are simple, structured, and very motivating.",
    name: "James K.",
    title: "Guitar Student"
  },
  {
    quote: "As a beginner in piano, I was nervous. But my instructor is patient and encouraging—now I look forward to practice every day.",
    name: "Sophia L.",
    title: "Piano Student"
  },
  {
    quote: "The vocal training classes improved not only my singing but also my confidence on stage. Truly life-changing!",
    name: "Michael T.",
    title: "Vocal Student"
  }
];

const TestimonialCards = () => {
  return (
    <div className="relative flex flex-col items-center justify-center h-[50rem] w-full overflow-hidden py-20 md:py-28 lg:py-32 bg-white dark:bg-black dark:bg-grid-white/[0.2]">
        <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 z-10">
        Hear our Harmony : Voices of Success
      </h2>
      <div className="flex justify-center w-full overflow-hidden px-6 sm:px-8 lg:px-12">
        <div className="w-full max-w-7xl">
          <InfiniteMovingCards 
            items={testimonials} 
            direction="right" 
            speed="slow"
          />
        </div>
      </div>
    </div>
  )
}

export default TestimonialCards;
