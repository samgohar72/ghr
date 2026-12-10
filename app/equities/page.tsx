'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function EquitiesHome() {
  return (
    <main className="min-h-screen">
      <section className="bg-brand-black py-32 md:py-48">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <img
              src="https://customer-assets-lqy194kg.emergentagent.net/job_ghr-multi-brand/artifacts/a68ecc0f896eb02b_Gemini_Generated_Image_utxa0autxa0autxa.png"
              alt="GHR Equities"
              className="w-56 sm:w-72 md:w-96 -ml-6 md:-ml-10 mb-8 md:mb-12 animate-logo-fade-in motion-reduce:animate-none"
            />
            <h1 className="text-5xl md:text-7xl font-bold text-brand-white mb-6">
              We buy buildings
              <br />
              and make them better.
            </h1>
            <p className="text-xl md:text-2xl text-brand-silver mb-12">
              Commercial and multi-family property in New Jersey: bought, improved and held for the long term.
            </p>
            <Link
              href="/equities/submit"
              className="inline-block px-8 py-4 bg-transparent text-brand-white font-medium border-2 border-brand-white hover:bg-brand-white hover:text-brand-black transition-colors"
            >
              Send Us a Deal →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-brand-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-16 text-center">
            Our Criteria
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="border border-brand-silver-light p-8">
              <h3 className="text-2xl font-bold text-brand-black mb-4">Multifamily</h3>
              <p className="text-brand-silver-dark">
                Apartment buildings with steady cash flow and room to improve them.
              </p>
            </div>
            <div className="border border-brand-silver-light p-8">
              <h3 className="text-2xl font-bold text-brand-black mb-4">Commercial</h3>
              <p className="text-brand-silver-dark">
                Retail, office and mixed-use buildings in busy locations with tenants who stay.
              </p>
            </div>
            <div className="border border-brand-silver-light p-8">
              <h3 className="text-2xl font-bold text-brand-black mb-4">Value-Add</h3>
              <p className="text-brand-silver-dark">
                Properties that aren't living up to their potential and can be fixed with better management and focused improvements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-white mb-16 text-center">
            How We Work
          </h2>
          <div className="grid md:grid-cols-4 gap-12 max-w-7xl mx-auto">
            <div className="text-center">
              <div className="text-6xl font-bold text-brand-silver mb-6">01</div>
              <h3 className="text-xl font-bold text-brand-white mb-3">Source</h3>
              <p className="text-brand-silver">
                We find properties through our network, both on and off the market.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-brand-silver mb-6">02</div>
              <h3 className="text-xl font-bold text-brand-white mb-3">Underwrite</h3>
              <p className="text-brand-silver">
                We run the numbers carefully and do our homework on every property.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-brand-silver mb-6">03</div>
              <h3 className="text-xl font-bold text-brand-white mb-3">Acquire</h3>
              <p className="text-brand-silver">
                We move quickly and close with as little drama as possible.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-brand-silver mb-6">04</div>
              <h3 className="text-xl font-bold text-brand-white mb-3">Optimize</h3>
              <p className="text-brand-silver">
                We make the improvements that matter, then manage the property ourselves.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-white mb-6">
            Have a property we should see?
          </h2>
          <p className="text-xl text-brand-silver mb-12 max-w-2xl mx-auto">
            Everything you send us stays confidential, and a person will read it.
          </p>
          <Link
            href="/equities/submit"
            className="inline-block px-8 py-4 bg-transparent text-brand-white font-medium border-2 border-brand-white hover:bg-brand-white hover:text-brand-black transition-colors"
          >
            Send Us a Deal
          </Link>
        </div>
      </section>
    </main>
  )
}
