"use client"

import { useEffect } from "react"
import { X, CheckCircle2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface ThankYouModalProps {
  isOpen: boolean
  onClose: () => void
  userName: string
}

export default function ThankYouModal({ isOpen, onClose, userName }: ThankYouModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "unset"
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const firstName = userName.split(" ")[0]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-4 right-4 w-16 h-16 bg-[hsl(var(--coral))]/20 rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-4 left-4 w-20 h-20 bg-[hsl(var(--ocean-blue))]/20 rounded-full blur-2xl animate-pulse" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[hsl(var(--navy))]/60 hover:text-[hsl(var(--navy))] transition-colors"
          aria-label="Close modal"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="relative text-center">
          <div className="mx-auto w-16 h-16 bg-[hsl(var(--sea-teal))]/10 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-10 w-10 text-[hsl(var(--sea-teal))]" />
          </div>

          <h3 className="font-heading text-2xl md:text-3xl font-bold text-[hsl(var(--navy))] mb-3">
            Thanks {firstName}!
          </h3>

          <p className="text-[hsl(var(--navy))]/70 text-lg mb-6">
            Thanks for getting in touch! We will get back to you as soon as possible.
          </p>

          <div className="flex items-center justify-center gap-2 text-sm text-[hsl(var(--navy))]/60 mb-6">
            <Sparkles className="h-4 w-4 text-[hsl(var(--gold-accent))]" />
            <span>Expect a reply within 24 hours</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={onClose}
              className="flex-1 bg-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))]/90 text-white"
            >
              Awesome!
            </Button>
            <Button
              asChild
              variant="outline"
              className="flex-1 border-2 border-[hsl(var(--ocean-blue))] text-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))] hover:text-white bg-transparent"
              onClick={onClose}
            >
              <Link href="#services">View Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
