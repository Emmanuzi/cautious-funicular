import Link from "next/link"
import { Search, Images, MapPin, Star, Zap, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <header id="home" className="relative overflow-hidden pt-28 md:pt-36 pb-20 hero-gradient">
      {/* Animated blobs */}
      <div className="absolute w-72 h-72 bg-[hsl(var(--ocean-blue))] top-10 left-10 rounded-full blur-3xl opacity-20 animate-[floaty_6s_ease-in-out_infinite]" />
      <div
        className="absolute w-80 h-80 bg-[hsl(var(--coral))] -top-10 right-10 rounded-full blur-3xl opacity-20 animate-[floaty_6s_ease-in-out_infinite]"
        style={{ animationDelay: "0.8s" }}
      />
      <div
        className="absolute w-96 h-96 bg-[hsl(var(--sea-teal))] bottom-0 left-1/2 -translate-x-1/2 rounded-full blur-3xl opacity-20 animate-[floaty_6s_ease-in-out_infinite]"
        style={{ animationDelay: "1.4s" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <span className="inline-flex items-center gap-2 px-3 py-1 text-xs rounded-full bg-[hsl(var(--cool-gray))] text-[hsl(var(--navy))] shadow-sm animate-[pulseSoft_2.2s_ease-in-out_infinite]">
          <MapPin className="h-3 w-3 text-[hsl(var(--ocean-blue))]" />
          Kilifi • Malindi • Watamu
        </span>

        <h1 className="font-heading font-extrabold text-4xl md:text-6xl leading-tight mt-6">
          Bring Your <span className="gradient-text">Kilifi Business</span> Online
        </h1>

        <p className="text-[hsl(var(--navy))]/70 max-w-2xl mx-auto text-lg md:text-xl mt-4">
          I build elegant, fast, and high‑converting websites with color and font psychology that turn clicks into
          customers — including WhatsApp funnels, bookings, and local SEO.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))]/90 text-white shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <Link href="#contact">
              <Search className="h-4 w-4" />
              Get a Free Website Audit
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-[hsl(var(--ocean-blue))] text-[hsl(var(--ocean-blue))] hover:bg-[hsl(var(--ocean-blue))] hover:text-white bg-transparent"
          >
            <Link href="#portfolio">
              <Images className="h-4 w-4" />
              See Recent Work
            </Link>
          </Button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
          <div className="inline-flex items-center gap-2 px-3 py-1 text-xs rounded-full bg-[hsl(var(--cool-gray))] text-[hsl(var(--navy))]">
            <Star className="h-3 w-3 text-[hsl(var(--gold-accent))]" />
            50+ projects
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 text-xs rounded-full bg-[hsl(var(--cool-gray))] text-[hsl(var(--navy))]">
            <Zap className="h-3 w-3 text-[hsl(var(--coral))]" />
            Fast delivery
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 text-xs rounded-full bg-[hsl(var(--cool-gray))] text-[hsl(var(--navy))]">
            <ShieldCheck className="h-3 w-3 text-[hsl(var(--sea-teal))]" />
            98% satisfaction
          </div>
        </div>
      </div>
    </header>
  )
}
