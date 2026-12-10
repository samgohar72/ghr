'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

export default function ManagementOwners() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const faqs = [
    {
      question: 'What are your management fees?',
      answer: 'Fees depend on the property type and the scope of services required. We provide a written proposal with transparent pricing before any agreement is signed.'
    },
    {
      question: 'How do you screen tenants?',
      answer: 'We verify credit history, employment and rental history, conduct a criminal background check, and contact prior landlords.'
    },
    {
      question: 'When do I receive my rental income?',
      answer: 'Owner distributions are made monthly after rent is collected and expenses are paid. The exact schedule is confirmed when your account is established.'
    },
    {
      question: 'Can I still access my property?',
      answer: 'Yes. As the owner, you may access your property with proper notice to tenants, and we will help coordinate the visit.'
    },
    {
      question: 'What happens if a tenant doesn’t pay rent?',
      answer: 'We follow up promptly, document all communication and work with the tenant to resolve the matter. If formal action is required, we manage the legal process on your behalf.'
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
            What property owners can expect from GHR Management.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="bg-brand-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-16 text-center">
            Owner Services
          </h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="border-l-4 border-brand-black pl-8">
              <h3 className="text-2xl font-bold text-brand-black mb-4">Clear Reporting</h3>
              <p className="text-brand-silver-dark leading-relaxed">
                Regular visibility into the performance of each property, including occupancy, income and expenses.
              </p>
            </div>
            <div className="border-l-4 border-brand-black pl-8">
              <h3 className="text-2xl font-bold text-brand-black mb-4">Maintenance Updates</h3>
              <p className="text-brand-silver-dark leading-relaxed">
                Clear communication on maintenance items, including the work required, the vendor assigned and the associated cost.
              </p>
            </div>
            <div className="border-l-4 border-brand-black pl-8">
              <h3 className="text-2xl font-bold text-brand-black mb-4">Monthly Statements</h3>
              <p className="text-brand-silver-dark leading-relaxed">
                A monthly statement for each property detailing income, expenses and net cash flow.
              </p>
            </div>
            <div className="border-l-4 border-brand-black pl-8">
              <h3 className="text-2xl font-bold text-brand-black mb-4">Year-End Paperwork</h3>
              <p className="text-brand-silver-dark leading-relaxed">
                Complete year-end documentation to support tax preparation.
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
