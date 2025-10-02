"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

interface Feature {
  id: string
  name: string
  price: number
  description: string
}

const features: Feature[] = [
  { id: "responsive", name: "Responsive Design", price: 0, description: "Included in all packages" },
  { id: "pages", name: "Multi-page Website (5+ pages)", price: 3000, description: "Additional pages beyond landing" },
  { id: "ecommerce", name: "E-commerce Integration", price: 8000, description: "Online store with payment" },
  { id: "booking", name: "Booking System", price: 6000, description: "Appointment scheduling" },
  { id: "blog", name: "Blog/News Section", price: 2000, description: "Content management" },
  { id: "seo", name: "Advanced SEO Package", price: 3500, description: "Full optimization" },
  { id: "analytics", name: "Analytics Dashboard", price: 2500, description: "Track your visitors" },
  { id: "social", name: "Social Media Integration", price: 1500, description: "Auto-post to socials" },
  { id: "custom", name: "Custom Features", price: 5000, description: "Unique functionality" },
]

export default function PricingCalculator() {
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["responsive"])
  const basePrice = 4000

  const toggleFeature = (featureId: string) => {
    if (featureId === "responsive") return // Always included

    setSelectedFeatures((prev) =>
      prev.includes(featureId) ? prev.filter((id) => id !== featureId) : [...prev, featureId],
    )
  }

  const totalPrice =
    basePrice +
    features
      .filter((f) => selectedFeatures.includes(f.id) && f.id !== "responsive")
      .reduce((sum, f) => sum + f.price, 0)

  return (
    <section className="py-20 bg-[hsl(var(--sand))]/30">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold">Calculate Your Project Cost</h2>
          <p className="text-[hsl(var(--navy))]/70 mt-3">Select the features you need and get an instant estimate</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-xl">Select Features</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {features.map((feature) => (
                <div key={feature.id} className="flex items-start space-x-3">
                  <Checkbox
                    id={feature.id}
                    checked={selectedFeatures.includes(feature.id)}
                    onCheckedChange={() => toggleFeature(feature.id)}
                    disabled={feature.id === "responsive"}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <Label
                      htmlFor={feature.id}
                      className={`font-medium cursor-pointer ${
                        feature.id === "responsive" ? "text-[hsl(var(--navy))]/50" : ""
                      }`}
                    >
                      {feature.name}
                      {feature.price > 0 && (
                        <span className="text-[hsl(var(--ocean-blue))] ml-2">
                          +Ksh {feature.price.toLocaleString()}
                        </span>
                      )}
                    </Label>
                    <p className="text-sm text-[hsl(var(--navy))]/60">{feature.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-2 border-[hsl(var(--ocean-blue))]">
              <CardHeader>
                <CardTitle className="font-heading text-xl">Your Estimate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Base Package</span>
                    <span>Ksh {basePrice.toLocaleString()}</span>
                  </div>
                  {features
                    .filter((f) => selectedFeatures.includes(f.id) && f.id !== "responsive")
                    .map((feature) => (
                      <div key={feature.id} className="flex justify-between text-sm">
                        <span>{feature.name}</span>
                        <span>Ksh {feature.price.toLocaleString()}</span>
                      </div>
                    ))}
                  <div className="border-t pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-lg">Total Estimate</span>
                      <span className="font-bold text-2xl text-[hsl(var(--ocean-blue))]">
                        Ksh {totalPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
                <Button
                  asChild
                  className="w-full mt-6 bg-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))]/90 text-white"
                >
                  <a href="#contact">Get Detailed Quote</a>
                </Button>
                <p className="text-xs text-center text-[hsl(var(--navy))]/60 mt-3">
                  Final price may vary based on complexity
                </p>
              </CardContent>
            </Card>

            <Card className="bg-[hsl(var(--sea-teal))]/10">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Why Choose Us?</h3>
                <ul className="text-sm space-y-2 text-[hsl(var(--navy))]/70">
                  <li className="flex gap-2">
                    <span className="text-[hsl(var(--sea-teal))]">✓</span>
                    <span>Local Kilifi business - we understand your market</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[hsl(var(--sea-teal))]">✓</span>
                    <span>Free domain & hosting for first year</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[hsl(var(--sea-teal))]">✓</span>
                    <span>30-day support after launch</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
