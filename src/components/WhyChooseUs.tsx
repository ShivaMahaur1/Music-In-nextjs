"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const content = [
  {
    title: "Expert Music Instructors",
    description: "Learn from highly qualified teachers who bring real-world experience and passion for music into every lesson."
  },
  {
    title: "Personalized Learning",
    description: "Our classes are tailored to your skill level and goals, ensuring you progress at your own pace with the right guidance."
  },
  {
    title: "Flexible Scheduling",
    description: "We offer online and in-person classes with flexible timings so you can learn music without disrupting your routine."
  },
  {
    title: "Performance Opportunities",
    description: "Showcase your talent through recitals, concerts, and events that help you build confidence as a musician."
  }
];


const WhyChooseUs = () => {
  return (
    <div>
        <StickyScroll content={content}/>
    </div>
  )
}

export default WhyChooseUs