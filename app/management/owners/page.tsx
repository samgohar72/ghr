'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

export default function ManagementOwners() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const faqs = [
    {
      question: 'What are your management fees?',
      answer: 'It depends on the type of property and what you want us to handle. We’ll give you a price in writing before you commit, so there’s nothing hiding in the fine print.'
    },
    {
      question: 'How do you screen tenants?',
      answer: 'We check credit, employment, rental history and criminal background, and we call previous landlords.'
    },
    {
      question: 'When do I receive my rental income?',
      answer: 'Once rent comes in and expenses are paid, the balance goes to you each month. We’ll confirm the exact schedule when we set up your account.'
    },
    {
      question: 'Can I still access my property?',
      answer: 'Yes. It’s your property. Because tenants live there, we give them proper notice first, and we’ll help arrange it.'
    },
    {
      question: 'What happens if a tenant doesn’t pay rent?',
      answer: 'We follow up quickly, put things in writing and work with the tenant first. If it comes to formal action, we handle the process for you.'
    },
  ]

  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-brand-white mb-6">
            For Property Owners
          </h1>
          <p className="text-xl text-brand-silver max-w-3xl">
            What you can expect from us as the owner.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="bg-brand-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-16 text-center">
            What You'll Get
          </h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="border-l-4 border-brand-black pl-8">
              <h3 className="text-2xl font-bold text-brand-black mb-4">Clear Reporting</h3>
              <p className="text-brand-silver-dark leading-relaxed">
                You can see how each property is doing: what's occupied, what came in and what went out.
              </p>
            </div>
            <div className="border-l-4 border-brand-black pl-8">
              <h3 className="text-2xl font-bold text-brand-black mb-4">Maintenance Updates</h3>
              <p className="text-brand-silver-dark leading-relaxed">
                You'll know what needs fixing, who is handling it and what it cost. No surprises on the statement.
              </p>
            </div>
            <div className="border-l-4 border-brand-black pl-8">
              <h3 className="text-2xl font-bold text-brand-black mb-4">Monthly Statements</h3>
              <p className="text-brand-silver-dark leading-relaxed">
                A monthly statement for each property showing income, expenses and what's left over.
              </p>
            </div>
            <div className="border-l-4 border-brand-black pl-8">
              <h3 className="text-2xl font-bold text-brand-black mb-4">Year-End Paperwork</h3>
              <p className="text-brand-silver-dark leading-relaxed">
                Everything your accountant will ask for at tax time, gathered in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-white mb-16 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-brand-silver-light">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-brand-silver-dark hover:bg-opacity-10 transition-colors"
                >
                  <span className="text-lg font-bold text-brand-white">{faq.question}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-brand-white flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-brand-white flex-shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5 text-brand-silver leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
