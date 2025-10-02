import { UmbrellaOff as UmbrellaBeach, Fish, Trees, Waves, Store } from "lucide-react"

export default function TrustBar() {
  const locations = [
    { icon: UmbrellaBeach, name: "Watamu" },
    { icon: Fish, name: "Malindi" },
    { icon: Trees, name: "Mariakani" },
    { icon: Waves, name: "Mtwapa" },
    { icon: Store, name: "Kilifi Town" },
  ]

  return (
    <section className="py-6 bg-[hsl(var(--cool-gray))] border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-6 md:gap-12 flex-wrap text-[hsl(var(--navy))]/60 text-sm uppercase tracking-wide">
        {locations.map((location) => (
          <span key={location.name} className="flex items-center gap-2">
            <location.icon className="h-4 w-4 text-[hsl(var(--ocean-blue))]" />
            {location.name}
          </span>
        ))}
      </div>
    </section>
  )
}
