'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function AboutPage() {
  const divisions = [
    {
      name: 'GHR Construction',
      href: '/construction',
      description:
        'Residential and commercial construction, renovations, design-build and project management across New Jersey.',
    },
    {
      name: 'GHR Management',
      href: '/management',
      description:
        'Full-service property management for owners, with responsive support for tenants.',
    },
    {
      name: 'GHR Equities',
      href: '/equities',
      description:
        'Acquisition and repositioning of commercial and multi-family property in New Jersey.',
    },
  ]

  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-brand-white mb-6">
            About GHR Group
          </h1>
          <p className="text-xl text-brand-silver max-w-3xl">
            Building. Managing. Growing.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="bg-brand-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 max-w-7xl mx-auto items-start">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-brand-black">
                Our Story
              </h2>
            </div>
            <div className="space-y-6 text-lg text-brand-silver-dark leading-relaxed">
              <p>
                GHR Group is a New Jersey real estate and construction company with three divisions: construction, property management and real estate investment.
              </p>
              <p>
                Operating all three divisions together allows a property to move from planning and construction through management and long-term ownership with one accountable team. Whether you are building, renting or investing, you work directly with the same people.
              </p>
              <p>
                Across every division we hold to the same standards: clear communication, careful workmanship and lasting client relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-white mb-16 text-center">
            Our Divisions
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {divisions.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                className="group border-2 border-brand-silver-dark p-8 hover:border-brand-white transition-colors flex flex-col"
              >
                <h3 className="text-2xl font-bold text-brand-white mb-4">{d.name}</h3>
                <p className="text-brand-silver leading-relaxed mb-8 flex-1">{d.description}</p>
                <span className="inline-flex items-center text-brand-white font-medium">
                  Learn more
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-brand-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-16 text-center">
            Leadership
          </h2>
          <div className="max-w-md mx-auto">
            <div className="text-center">
              <img
                src="/sam-gohar-photo.jpg"
                alt="Sam Gohar"
                className="w-full mb-6"
              />
              <h3 className="text-2xl font-bold text-brand-black mb-2">Sam Gohar</h3>
              <p className="text-brand-silver-dark mb-4">Founder & President</p>
              <p className="text-brand-silver-dark leading-relaxed">
                Sam leads GHR Group and its three divisions, and is the primary point of contact for construction, property management and investment inquiries.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
