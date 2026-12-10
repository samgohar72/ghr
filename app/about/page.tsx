'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function AboutPage() {
  const divisions = [
    {
      name: 'GHR Construction',
      href: '/construction',
      description:
        'New homes, commercial buildings and renovations across New Jersey, plus design-build and project management.',
    },
    {
      name: 'GHR Management',
      href: '/management',
      description:
        'Day-to-day management for property owners, and a landlord that picks up the phone for tenants.',
    },
    {
      name: 'GHR Equities',
      href: '/equities',
      description:
        'We buy and improve commercial and multi-family property in New Jersey, and we’re open to deals.',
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
                GHR Group is a New Jersey real estate and construction company with three arms: we build, we manage, and we invest.
              </p>
              <p>
                Keeping all three under one roof means a property can go from the first plans to long-term ownership without being passed from one company to the next. Whether you're building, renting or investing, you're talking to the same people.
              </p>
              <p>
                Across all three, we try to work the same way: say what we mean, do careful work, and stay in touch long after the job is done.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-white mb-16 text-center">
            The Three Companies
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
                Sam runs GHR Group and is usually the person you'll speak with, whether the conversation is about a build, a building or a deal.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
