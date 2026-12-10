'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function AboutPage() {
  const divisions = [
    {
      name: 'GHR Construction',
      href: '/construction',
      description:
        'Quality construction services for residential and commercial projects throughout New Jersey, from new homes and renovations to design-build and project management.',
    },
    {
      name: 'GHR Management',
      href: '/management',
      description:
        'Professional property management that maximizes returns and minimizes hassle for owners, with a responsive experience for tenants.',
    },
    {
      name: 'GHR Equities',
      href: '/equities',
      description:
        'Strategic real estate investment: acquiring and optimizing commercial and multi-family properties throughout New Jersey.',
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
                GHR Group is a diversified real estate and construction group committed to delivering exceptional results across multiple sectors. Through our three specialized divisions, we provide comprehensive solutions for building, managing, and investing in real estate.
              </p>
              <p>
                Our integrated approach allows us to serve clients at every stage of the property lifecycle, from the first foundation to long-term ownership. Whether you are building, managing, or investing, you work with one trusted team.
              </p>
              <p>
                Across every division we hold ourselves to the same standards: honest communication, quality craftsmanship, and lasting relationships with our clients, partners, and communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-white mb-16 text-center">
            Our Companies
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
                Sam leads GHR Group and its three divisions with a focus on quality, integrity, and client satisfaction across construction, property management, and real estate investment.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
