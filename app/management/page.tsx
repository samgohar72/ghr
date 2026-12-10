'use client'

import Link from 'next/link'

export default function ManagementHome() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-brand-black py-32 md:py-48">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <img
              src="https://customer-assets-lqy194kg.emergentagent.net/job_ghr-multi-brand/artifacts/2fb6642a16ca0fd5_Gemini_Generated_Image_nq68nunq68nunq68.png"
              alt="GHR Management"
              className="w-56 sm:w-72 md:w-96 -ml-6 md:-ml-10 mb-8 md:mb-12 animate-logo-fade-in motion-reduce:animate-none"
            />
            <h1 className="text-5xl md:text-7xl font-bold text-brand-white mb-6">
              We manage the property. You keep the peace of mind.
            </h1>
            <p className="text-xl md:text-2xl text-brand-silver mb-12">
              Property management for owners who would rather not take the midnight calls.
            </p>
            <Link
              href="/management/contact"
              className="inline-block px-8 py-4 bg-brand-white text-brand-black font-medium border-2 border-brand-white hover:bg-brand-black hover:text-brand-white transition-colors"
            >
              Talk to Us →
            </Link>
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="bg-brand-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            <div className="border-b-2 border-brand-black pb-8">
              <h3 className="text-2xl font-bold text-brand-black mb-3">Tenant Screening</h3>
              <p className="text-brand-silver-dark">Credit, employment, rental history and background checks before anyone signs a lease.</p>
            </div>
            <div className="border-b-2 border-brand-black pb-8">
              <h3 className="text-2xl font-bold text-brand-black mb-3">Rent Collection</h3>
              <p className="text-brand-silver-dark">Rent collected and accounted for every month.</p>
            </div>
            <div className="border-b-2 border-brand-black pb-8">
              <h3 className="text-2xl font-bold text-brand-black mb-3">Maintenance Coordination</h3>
              <p className="text-brand-silver-dark">Repairs scheduled and handled with trusted vendors.</p>
            </div>
            <div className="border-b-2 border-brand-black pb-8">
              <h3 className="text-2xl font-bold text-brand-black mb-3">Financial Reporting</h3>
              <p className="text-brand-silver-dark">Monthly statements and year-end paperwork for your tax preparer.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-white mb-16 text-center">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="text-6xl font-bold text-brand-silver mb-6">01</div>
              <h3 className="text-2xl font-bold text-brand-white mb-4">Consultation</h3>
              <p className="text-brand-silver">
                We look at the property, ask what you want from it, and agree on a plan.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-brand-silver mb-6">02</div>
              <h3 className="text-2xl font-bold text-brand-white mb-4">Onboarding</h3>
              <p className="text-brand-silver">
                We find tenants, prepare the lease and get the paperwork in order.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-brand-silver mb-6">03</div>
              <h3 className="text-2xl font-bold text-brand-white mb-4">Management</h3>
              <p className="text-brand-silver">
                From there we run the day-to-day: rent, repairs and questions from tenants.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-brand-white py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">
            Want a hand with your property?
          </h2>
          <p className="text-xl text-brand-silver-dark mb-12 max-w-2xl mx-auto">
            Tell us what you own and what you're hoping for. We'll tell you what we'd do.
          </p>
          <Link
            href="/management/contact"
            className="inline-block px-8 py-4 bg-brand-black text-brand-white font-medium hover:bg-brand-silver-dark transition-colors"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </main>
  )
}
