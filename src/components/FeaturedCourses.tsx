"use client";
import React from "react";
import courseData from "../data/music_courses.json";
import Link from "next/link";
import { ButtonsCard } from "./ui/tailwindcss-buttons";
import { BackgroundGradient } from "./ui/background-gradient";

interface Course {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  instructor: string;
  isFeatured: boolean;
  image: string;
}

const FeaturedCourses = () => {
  const FeaturedCourses = courseData.courses.filter(
    (course: Course) => course.isFeatured
  );
  return (
    <div className="py-12 bg-black">
      <div className="text-center">
        <h2 className="text-base text-neutral-300 font-semibold tracking-wide uppercase">
          Featured Courses
        </h2>
        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-300 sm:text-4xl">
          Learn with best
        </p>
      </div>

      <div className="mt-10 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {FeaturedCourses.map((course: Course) => (
            <div key={course.id} className="flex justify-center">
                
              <BackgroundGradient className="rounded-2xl max-w-sm w-full p-4 sm:p-6 bg-white dark:bg-zinc-900 shadow-lg hover:shadow-xl transition-shadow">
                {/* Image */}
                <div className="relative w-full h-48 sm:h-56 overflow-hidden rounded-xl">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-neutral-200 mt-4">
                  {course.title}
                </h3>

                {/* Instructor */}
                <p className="text-sm font-medium text-gray-600 dark:text-neutral-400 mb-2">
                  by {course.instructor}
                </p>

                {/* Description */}
                <p className="text-sm text-gray-700 dark:text-neutral-400 line-clamp-2">
                  {course.description}
                </p>

                {/* Price & Button */}
                <div className="flex items-center justify-between mt-5">
                  <span className="text-base font-bold text-black dark:text-white">
                    ${course.price}
                  </span>
                  <button className="rounded-full px-5 py-2 text-white text-sm font-semibold bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 transition">
                    Enroll Now
                  </button>
                </div>
              </BackgroundGradient>
            </div>
          ))}
        </div>
      </div>

<div className="mt-20 text-center">
      <button className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
        <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
        <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-3 py-1 text-sm font-medium text-white backdrop-blur-3xl">
          <Link href={"/courses"}> View All courses</Link>
        </span>
      </button>
      </div>
    </div>
  );
};

export default FeaturedCourses;
