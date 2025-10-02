import Link from "next/link"
import { Phone, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CTABanner() {
  return (
    <section
      className="py-16 text-center text-white relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, hsl(var(--ocean-blue)), hsl(var(--sea-teal)))",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h2 className="font-heading text-3xl md:text-4xl font-bold">Ready to grow your traffic and sales?</h2>
        <p className="mt-3 text-lg">Let&apos;s craft a beautiful, fast website that converts — tailored for Kilifi.</p>
        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-white text-[hsl(var(--ocean-blue))] hover:bg-white/90">
            <Link href="#contact">
              <Phone className="h-4 w-4" />
              Get Free Consultation
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-[hsl(var(--ocean-blue))] bg-transparent"
          >
            <Link href="#portfolio">
              <Eye className="h-4 w-4" />
              View Portfolio
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
