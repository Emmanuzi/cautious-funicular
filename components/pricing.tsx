import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const packages = [
  {
    name: "Starter",
    description: "Best for new local businesses",
    price: "Ksh 4,000 - 6,500",
    badge: "Most Popular",
    badgeColor: "bg-[hsl(var(--gold-accent))]",
    features: ["1‑page landing (responsive)", "WhatsApp CTA", "Basic on‑page SEO", "Domain & Hosting (1st Year)"],
    highlighted: true,
  },
  {
    name: "Growth",
    description: "For growing brands ready to scale",
    price: "Ksh 8,500 - 10,000",
    badge: "Popular",
    badgeColor: "bg-[hsl(var(--ocean-blue))]",
    features: [
      "3‑5 pages (Home, About, Services, Contact)",
      "Blog or Portfolio",
      "Analytics + SEO setup",
      "Domain & Hosting (1st Year)",
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    description: "For e‑commerce or custom systems",
    price: "Ksh 12,000 - 30,000",
    features: [
      "Store or booking system",
      "API integration (with your backend)",
      "Performance & security hardening",
      "Domain & Hosting (1st Year)",
    ],
  },
  {
    name: "Social Presence",
    description: "Grow your audience & engagement",
    price: "Ksh 3,000",
    priceNote: "/mo",
    features: [
      "12 Posts/Month (FB/IG)",
      "Content Creation & Scheduling",
      "Community Interaction & Replies",
      "Basic Monthly Performance Report",
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold">Clear, Affordable Packages</h2>
        <p className="text-[hsl(var(--navy))]/70 max-w-2xl mx-auto mt-3">
          Transparent pricing for Kilifi businesses. Get a custom quote based on your specific needs.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {packages.map((pkg) => (
            <Card
              key={pkg.name}
              className={`text-left relative hover:-translate-y-1 transition-transform ${
                pkg.highlighted ? "border-2 border-[hsl(var(--ocean-blue))]" : ""
              }`}
            >
              {pkg.badge && (
                <Badge className={`absolute -top-3 right-4 ${pkg.badgeColor} text-white`}>{pkg.badge}</Badge>
              )}
              <CardHeader>
                <CardTitle className="font-heading text-2xl">{pkg.name}</CardTitle>
                <p className="text-sm text-[hsl(var(--navy))]/70">{pkg.description}</p>
                <p className="mt-4 font-bold text-xl text-[hsl(var(--ocean-blue))]">
                  {pkg.price}
                  {pkg.priceNote && <span className="text-sm font-normal">{pkg.priceNote}</span>}
                </p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span className="text-[hsl(var(--sea-teal))]">✓</span>
                      <span className={feature.includes("Domain & Hosting") ? "font-semibold" : ""}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className="w-full mt-6 bg-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))]/90 text-white"
                >
                  <Link href="#contact">Request Quote</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-8 text-sm text-[hsl(var(--navy))]/60">
          Final price depends on project complexity. All website packages include a responsive, modern design.
        </p>
      </div>
    </section>
  )
}
