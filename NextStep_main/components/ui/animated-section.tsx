"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  animation?: "fade-in" | "slide-in-left" | "slide-in-right" | "scale-in"
  delay?: number
}

export function AnimatedSection({ children, className, animation = "fade-in", delay = 0 }: AnimatedSectionProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true)
          }, delay)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [delay])

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out",
        isVisible ? "opacity-100" : "opacity-0",
        isVisible && animation === "fade-in" && "animate-fade-in",
        isVisible && animation === "slide-in-left" && "animate-slide-in-left",
        isVisible && animation === "slide-in-right" && "animate-slide-in-right",
        isVisible && animation === "scale-in" && "animate-scale-in",
        className,
      )}
    >
      {children}
    </div>
  )
}
