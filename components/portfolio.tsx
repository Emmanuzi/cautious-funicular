"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    id: 1,
    title: "Kilifi Restaurant Site",
    description: "Menu showcase with WhatsApp ordering and table booking.",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80",
    tags: ["HTML/CSS", "Tailwind", "WhatsApp CTA"],
    category: "restaurant",
  },
  {
    id: 2,
    title: "Salon Booking Portal",
    description: "Calendar bookings with reminders — reduced no‑shows.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
    tags: ["JavaScript", "Booking", "UX"],
    category: "salon",
  },
  {
    id: 3,
    title: "Coast BnB Landing Page",
    description: "Immersive visuals with seasonal promo banner and leads.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    tags: ["Landing Page", "A/B Test", "SEO"],
    category: "tourism",
  },
]

const categories = ["all", "restaurant", "salon", "tourism"]

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredProjects = activeCategory === "all" ? projects : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="portfolio" className="py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold">Recent Work</h2>
        <p className="text-[hsl(var(--navy))]/70 max-w-2xl mx-auto mt-3">
          A few projects that helped local businesses grow.
        </p>

        <div className="flex items-center justify-center gap-3 mt-8 flex-wrap">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={
                activeCategory === category ? "bg-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))]/90" : ""
              }
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="overflow-hidden group hover:-translate-y-1 transition-transform">
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <CardHeader>
                <CardTitle className="font-heading text-xl text-left">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-left">
                <p className="text-sm text-[hsl(var(--navy))]/70">{project.description}</p>
                <div className="mt-3 flex gap-2 flex-wrap">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-[hsl(var(--ocean-blue))] text-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))] hover:text-white bg-transparent"
          >
            <Link href="#contact">Request Similar Project</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
