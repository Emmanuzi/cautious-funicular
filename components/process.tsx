import { Lightbulb, PenTool, Code, Rocket } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

const steps = [
  {
    icon: Lightbulb,
    title: "1. Discover",
    description: "Free audit, goals, ideal customer, and brand palette/typography.",
    color: "bg-[hsl(var(--ocean-blue))]",
  },
  {
    icon: PenTool,
    title: "2. Design",
    description: "Wireframes, UI kit, micro‑interactions, content guidance.",
    color: "bg-[hsl(var(--gold-accent))]",
  },
  {
    icon: Code,
    title: "3. Build",
    description: "HTML, Tailwind CSS, JS. Integrate with backend APIs and auth.",
    color: "bg-[hsl(var(--coral))]",
  },
  {
    icon: Rocket,
    title: "4. Launch & Optimize",
    description: "Speed, SEO, analytics, A/B tests, and continuous improvements.",
    color: "bg-[hsl(var(--sea-teal))]",
  },
]

export default function Process() {
  return (
    <section id="process" className="py-20 bg-[hsl(var(--cool-gray))]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center">Simple, Collaborative Process</h2>
        <p className="text-[hsl(var(--navy))]/70 max-w-2xl mx-auto text-center mt-3">
          I work closely with your backend dev to ship fast and right — from brief to launch.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
          {steps.map((step) => (
            <Card key={step.title} className="text-center hover:-translate-y-1 transition-transform">
              <CardHeader>
                <div className={`w-12 h-12 rounded-full ${step.color} text-white grid place-content-center mx-auto`}>
                  <step.icon className="h-6 w-6" />
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-[hsl(var(--navy))]/70">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
