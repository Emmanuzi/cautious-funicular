"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X, CheckCircle2 } from "lucide-react"

export default function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false)
  const [hasShown, setHasShown] = useState(false)
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Detect mouse leaving from top of viewport
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true)
        setHasShown(true)
      }
    }

    // Only add listener after 5 seconds on page
    const timer = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave)
    }, 5000)

    return () => {
      clearTimeout(timer)
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [hasShown])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, send email to backend
    console.log("[v0] Exit intent email submitted:", email)
    setIsSubmitted(true)

    setTimeout(() => {
      setIsVisible(false)
    }, 3000)
  }

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-in fade-in duration-300">
      <Card className="max-w-md mx-4 relative animate-in zoom-in-95 duration-300">
        <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => setIsVisible(false)}>
          <X className="w-4 h-4" />
        </Button>

        {!isSubmitted ? (
          <>
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-[hsl(var(--ocean-blue))]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎁</span>
              </div>
              <CardTitle className="font-heading text-2xl">Wait! Before You Go...</CardTitle>
              <p className="text-[hsl(var(--navy))]/70 text-sm mt-2">
                Get a FREE website audit worth Ksh 2,500! We'll analyze your current online presence and show you
                exactly how to improve.
              </p>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="exit-email">Your Email Address</Label>
                  <Input
                    id="exit-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="mt-1"
                  />
                </div>

                <div className="bg-[hsl(var(--sand))]/50 p-4 rounded-lg">
                  <p className="text-sm font-semibold mb-2">You'll receive:</p>
                  <ul className="text-sm space-y-1 text-[hsl(var(--navy))]/70">
                    <li className="flex gap-2">
                      <span className="text-[hsl(var(--sea-teal))]">✓</span>
                      <span>Website performance analysis</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[hsl(var(--sea-teal))]">✓</span>
                      <span>SEO improvement tips</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[hsl(var(--sea-teal))]">✓</span>
                      <span>Mobile optimization report</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[hsl(var(--sea-teal))]">✓</span>
                      <span>Competitor comparison</span>
                    </li>
                  </ul>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))]/90 text-white"
                >
                  Get My Free Audit
                </Button>

                <p className="text-xs text-center text-[hsl(var(--navy))]/60">
                  No spam, just valuable insights. Unsubscribe anytime.
                </p>
              </form>
            </CardContent>
          </>
        ) : (
          <CardContent className="py-12 text-center">
            <CheckCircle2 className="w-16 h-16 text-[hsl(var(--sea-teal))] mx-auto mb-4" />
            <h3 className="font-heading text-xl font-bold mb-2">Thank You!</h3>
            <p className="text-[hsl(var(--navy))]/70">
              We'll send your free website audit to <strong>{email}</strong> within 24 hours.
            </p>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
