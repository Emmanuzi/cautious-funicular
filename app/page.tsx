import Hero from "@/components/hero"
import TrustBar from "@/components/trust-bar"
import Services from "@/components/services"
import Process from "@/components/process"
import Stats from "@/components/stats"
import Portfolio from "@/components/portfolio"
import Testimonials from "@/components/testimonials"
import Pricing from "@/components/pricing"
import PricingCalculator from "@/components/pricing-calculator"
import FAQ from "@/components/faq"
import CTABanner from "@/components/cta-banner"
import Contact from "@/components/contact"
import StickyCTABar from "@/components/sticky-cta-bar"
import ExitIntentPopup from "@/components/exit-intent-popup"

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <Services />
      <Process />
      <Stats />
      <Portfolio />
      <Testimonials />
      <Pricing />
      <PricingCalculator />
      <FAQ />
      <CTABanner />
      <Contact />
      <StickyCTABar />
      <ExitIntentPopup />
    </main>
  )
}
