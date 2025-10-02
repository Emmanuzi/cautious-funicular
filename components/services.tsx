import Link from "next/link"
import { Palette, ShoppingCart, CalendarCheck, Instagram, MapPin, MessageCircle, Gauge } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: Palette,
    title: "High‑Converting Landing Pages",
    description: "Persuasive layouts using color psychology and typography that guide visitors to action.",
    features: ["Mobile‑first responsive", "Copy & CTA guidance", "Analytics ready"],
  },
  {
    icon: ShoppingCart,
    title: "E‑Commerce Stores",
    description: "Modern storefronts with secure checkout and inventory — built to scale with your backend.",
    features: ["Payment integration", "Product galleries", "Speed optimized"],
  },
  {
    icon: CalendarCheck,
    title: "Booking & Reservations",
    description: "Seamless appointment/room booking with reminders, perfect for salons, clinics, and stays.",
    features: ["Calendar integration", "Automated notices", "Forms & maps"],
  },
  {
    icon: Instagram,
    title: "Social Media Management",
    description: "Grow your local audience and engage customers with consistent, professional content for your brand.",
    features: ["Content Creation & Scheduling", "Community Engagement", "Performance Reports"],
  },
  {
    icon: MapPin,
    title: "Local SEO + Google Business",
    description: "Be found in Kilifi search results and Maps — structure, speed, and on‑page SEO best practices.",
    features: [],
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Sales Funnels",
    description: "Convert visitors via WhatsApp CTAs and lead capture that fits how locals prefer to chat.",
    features: [],
  },
  {
    icon: Gauge,
    title: "Care, Speed & Maintenance",
    description: "Ongoing updates, security checks, and performance tuning to keep sales flowing.",
    features: [],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold">Services that Drive Sales</h2>
        <p className="text-[hsl(var(--navy))]/70 max-w-2xl mx-auto mt-3">
          Custom web solutions tailored for Kilifi businesses: from beach resorts and restaurants to shops and service
          providers.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {services.map((service) => (
            <Card key={service.title} className="text-left hover:-translate-y-1 transition-transform">
              <CardHeader>
                <service.icon className="h-10 w-10 text-[hsl(var(--ocean-blue))] mb-4" />
                <CardTitle className="font-heading text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[hsl(var(--navy))]/70">{service.description}</p>
                {service.features.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <span className="text-[hsl(var(--sea-teal))]">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Button
            asChild
            size="lg"
            className="bg-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))]/90 text-white shadow-lg"
          >
            <Link href="#contact">
              <MessageCircle className="h-4 w-4" />
              Not sure what you need? Get free advice
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
