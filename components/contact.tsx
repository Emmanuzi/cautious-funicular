"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Mail, MessageCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import ThankYouModal from "@/components/thank-you-modal"

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [userName, setUserName] = useState("")
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const name = formData.get("name") as string

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1600))

    setUserName(name)
    setShowModal(true)
    setIsSubmitting(false)

    formRef.current?.reset()
  }

  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold">Get In Touch</h2>
            <p className="text-[hsl(var(--navy))]/70 max-w-2xl mt-3">
              Have a project or question? I&apos;ll reply within 24 hours.
            </p>

            <Card className="mt-6 hover:-translate-y-1 transition-transform">
              <CardHeader>
                <Mail className="h-8 w-8 text-[hsl(var(--ocean-blue))] mb-3" />
                <CardTitle className="font-heading text-xl">Email</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[hsl(var(--navy))]/70">For detailed inquiries and project discussions.</p>
                <Button
                  asChild
                  className="mt-4 bg-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))]/90 text-white"
                >
                  <a href="mailto:queenlisa@example.com">queenlisa@example.com</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="mt-4 hover:-translate-y-1 transition-transform">
              <CardHeader>
                <MessageCircle className="h-8 w-8 text-[hsl(var(--ocean-blue))] mb-3" />
                <CardTitle className="font-heading text-xl">WhatsApp</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[hsl(var(--navy))]/70">Prefer chat? Reach out and I&apos;ll respond quickly.</p>
                <Button
                  asChild
                  variant="outline"
                  className="mt-4 border-2 border-[hsl(var(--ocean-blue))] text-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))] hover:text-white bg-transparent"
                >
                  <a href="https://wa.me/254700000000">
                    <MessageCircle className="h-4 w-4" />
                    Start Chat
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card className="p-8">
            <form ref={formRef} onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" type="text" required className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" required className="mt-1" />
                </div>
              </div>
              <div className="mt-4">
                <Label htmlFor="company">Company (optional)</Label>
                <Input id="company" name="company" type="text" className="mt-1" />
              </div>
              <div className="mt-4">
                <Label htmlFor="message">Tell me about your project</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Describe goals, timeline, must‑have features…"
                  required
                  className="mt-1"
                />
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 bg-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))]/90 text-white"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </Card>
        </div>
      </div>

      <ThankYouModal isOpen={showModal} onClose={() => setShowModal(false)} userName={userName} />
    </section>
  )
}
