import Link from "next/link"
import { Github, Linkedin, Twitter, Instagram } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[hsl(var(--navy))] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div>
            <div className="font-heading text-2xl font-bold">Kilifi Web Studio</div>
            <p className="text-white/70 mt-2">Crafting elegant, fast websites that convert — for coastal businesses.</p>
          </div>

          <div className="flex justify-center gap-6 text-2xl">
            <Link href="#" aria-label="GitHub" className="hover:text-[hsl(var(--sea-teal))] transition-colors">
              <Github className="h-6 w-6" />
            </Link>
            <Link href="#" aria-label="LinkedIn" className="hover:text-[hsl(var(--sea-teal))] transition-colors">
              <Linkedin className="h-6 w-6" />
            </Link>
            <Link href="#" aria-label="Twitter" className="hover:text-[hsl(var(--sea-teal))] transition-colors">
              <Twitter className="h-6 w-6" />
            </Link>
            <Link href="#" aria-label="Instagram" className="hover:text-[hsl(var(--sea-teal))] transition-colors">
              <Instagram className="h-6 w-6" />
            </Link>
          </div>

          <div className="text-center md:text-right space-x-4">
            <Link href="#services" className="hover:text-[hsl(var(--sea-teal))] transition-colors">
              Services
            </Link>
            <Link href="#portfolio" className="hover:text-[hsl(var(--sea-teal))] transition-colors">
              Portfolio
            </Link>
            <Link href="#pricing" className="hover:text-[hsl(var(--sea-teal))] transition-colors">
              Packages
            </Link>
            <Link href="#contact" className="hover:text-[hsl(var(--sea-teal))] transition-colors">
              Contact
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-700 text-center text-white/60 text-sm">
          <p>&copy; {currentYear} Kilifi Web Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
