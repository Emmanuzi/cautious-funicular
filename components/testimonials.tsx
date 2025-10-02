import { Star, User } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const testimonials = [
  {
    name: "Sarah K.",
    role: "Bakery Owner, Kilifi",
    content:
      "Our inquiries doubled in a month. The page looks premium, loads fast, and customers message us directly on WhatsApp.",
  },
  {
    name: "James M.",
    role: "Salon Owner, Mtwapa",
    content: "Bookings are smooth and reminders cut no‑shows dramatically. Very professional and quick delivery.",
  },
  {
    name: "Grace W.",
    role: "Event Planner, Malindi",
    content: "Our event page felt premium and captured more registrations than ever. Highly recommend.",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-[hsl(var(--cool-gray))]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold">What Clients Say</h2>
        <p className="text-[hsl(var(--navy))]/70 max-w-2xl mx-auto mt-3">Local businesses share their experience.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="text-left hover:-translate-y-1 transition-transform">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[hsl(var(--ocean-blue))] text-white grid place-content-center">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-xs text-[hsl(var(--navy))]/60">{testimonial.role}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="italic text-[hsl(var(--navy))]/80">&ldquo;{testimonial.content}&rdquo;</p>
                <div className="mt-3 flex gap-1 text-[hsl(var(--gold-accent))]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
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
            className="bg-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))]/90 text-white shadow-lg"
          >
            <Link href="#contact">Join Happy Clients</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
