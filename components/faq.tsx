"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Card } from "@/components/ui/card"

const faqs = [
  {
    question: "How long does a site take?",
    answer: "Simple landing pages: ~1–2 weeks. Multi‑page or integrations vary with scope and backend.",
  },
  {
    question: "Do you handle copy and images?",
    answer:
      "I provide structure, tone, and layout guidance. I can use your assets or high‑quality stock with proper licenses.",
  },
  {
    question: "Can you integrate payments?",
    answer: "Yes — I collaborate with your backend developer to integrate secure payments and necessary APIs.",
  },
  {
    question: "Is my site optimized for SEO?",
    answer: "I ship best practices: semantic HTML, fast loads, metadata, and local SEO structures so you can be found.",
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20 bg-[hsl(var(--cool-gray))]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center">Frequently Asked Questions</h2>
        <div className="mt-10 max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="p-5">
              <button
                className="w-full text-left font-semibold flex justify-between items-center"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                {faq.question}
                <ChevronDown className={`h-5 w-5 transition-transform ${openIndex === index ? "rotate-180" : ""}`} />
              </button>
              {openIndex === index && <div className="mt-2 text-[hsl(var(--navy))]/70">{faq.answer}</div>}
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
