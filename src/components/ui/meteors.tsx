"use client"
import { cn } from "@/lib/utils"
import { motion } from "motion/react"
import React, { useEffect, useState } from "react"

export const Meteors = ({
  number = 20,
  className,
}: {
  number?: number
  className?: string
}) => {
  const [screenWidth, setScreenWidth] = useState(0)

  useEffect(() => {
    // Set screen width on mount (client-side only)
    setScreenWidth(window.innerWidth)

    const handleResize = () => setScreenWidth(window.innerWidth)
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const meteors = new Array(number).fill(true)

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {meteors.map((_, idx) => {
        const position = screenWidth
          ? idx * (screenWidth / number) // evenly across screen
          : idx * (800 / number) - 400   // fallback for SSR

        return (
          <span
            key={`meteor-${idx}`}
            className={cn(
              "animate-meteor-effect absolute h-0.5 w-0.5 rotate-[45deg] rounded-full bg-slate-500 shadow-[0_0_0_1px_#ffffff10]",
              "before:absolute before:top-1/2 before:h-[1px] before:w-[50px] before:-translate-y-1/2 before:bg-gradient-to-r before:from-[#64748b] before:to-transparent",
              className
            )}
            style={{
              top: "-40px", // start above viewport
              left: `${position}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.floor(Math.random() * 5) + 5}s`,
            }}
          />
        )
      })}
    </motion.div>
  )
}
