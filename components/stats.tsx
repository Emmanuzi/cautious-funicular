"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"

const baseStats = [
  { value: 50, label: "Projects Delivered", suffix: "", increment: 1 },
  { value: 98, label: "Client Satisfaction %", suffix: "%", increment: 0 },
  { value: 100, label: "On‑Time Delivery %", suffix: "%", increment: 0 },
  { value: 24, label: "Avg Response (hrs)", suffix: "h", increment: 0 },
]

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false)
  const [stats, setStats] = useState(baseStats)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.6 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const interval = setInterval(() => {
      setStats((prevStats) =>
        prevStats.map((stat) => (stat.increment > 0 ? { ...stat, value: stat.value + stat.increment } : stat)),
      )
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [isVisible])

  return (
    <section ref={sectionRef} className="py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-6 relative overflow-hidden">
            {stat.increment > 0 && isVisible && (
              <div className="absolute top-2 right-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(var(--sea-teal))] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[hsl(var(--sea-teal))]"></span>
                </span>
              </div>
            )}
            <div className="text-4xl font-extrabold text-[hsl(var(--ocean-blue))]">
              <AnimatedCounter target={stat.value} suffix={stat.suffix} isVisible={isVisible} />
            </div>
            <div className="text-[hsl(var(--navy))]/70 mt-2">{stat.label}</div>
            {stat.increment > 0 && isVisible && (
              <div className="text-xs text-[hsl(var(--sea-teal))] mt-1 font-semibold">LIVE</div>
            )}
          </Card>
        ))}
      </div>
    </section>
  )
}

function AnimatedCounter({
  target,
  suffix,
  isVisible,
}: {
  target: number
  suffix: string
  isVisible: boolean
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const frameDuration = 1000 / 60
    const totalFrames = Math.round(duration / frameDuration)
    let frame = 0

    const counter = setInterval(() => {
      frame++
      const progress = frame / totalFrames
      const currentCount = Math.round(target * progress)

      setCount(currentCount)

      if (frame === totalFrames) {
        clearInterval(counter)
        setCount(target)
      }
    }, frameDuration)

    return () => clearInterval(counter)
  }, [isVisible, target])

  return (
    <>
      {count}
      {suffix}
    </>
  )
}
