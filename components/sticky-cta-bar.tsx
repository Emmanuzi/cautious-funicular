"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Phone, Mail, Calculator } from "lucide-react"

export default function StickyCTABar() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show bar after scrolling 500px
      setIsVisible(window.scrollY > 500)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-[hsl(var(--ocean-blue))] shadow-lg animate-in slide-in-from-bottom duration-300">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="hidden md:block">
            <p className="font-semibold text-[hsl(var(--navy))]">Ready to grow your business online?</p>
            <p className="text-sm text-[hsl(var(--navy))]/70">Get a free consultation today</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <Button
              onClick={() => scrollToSection("contact")}
              className="flex-1 md:flex-none bg-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))]/90 text-white"
            >
              <Mail className="w-4 h-4 mr-2" />
              Get Quote
            </Button>

            <Button
              onClick={() => scrollToSection("pricing")}
              variant="outline"
              className="flex-1 md:flex-none border-[hsl(var(--ocean-blue))] text-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))]/10"
            >
              <Calculator className="w-4 h-4 mr-2" />
              Calculator
            </Button>

            <Button
              asChild
              variant="outline"
              className="flex-1 md:flex-none border-[hsl(var(--sea-teal))] text-[hsl(var(--sea-teal))] hover:bg-[hsl(var(--sea-teal))]/10 bg-transparent"
            >
              <a href="tel:+254712345678">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
