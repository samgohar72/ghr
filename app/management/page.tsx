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
              Professional Property Management.
            </h1>
            <p className="text-xl md:text-2xl text-brand-silver mb-12">
              Full-service management that protects your investment and simplifies ownership.
            </p>
            <Link
              href="/management/contact"
              className="inline-block px-8 py-4 bg-brand-white text-brand-black font-medium border-2 border-brand-white hover:bg-brand-black hover:text-brand-white transition-colors"
            >
              Request a Consultation →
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
              <p className="text-brand-silver-dark">Credit, employment, rental history and background verification for every applicant.</p>
            </div>
            <div className="border-b-2 border-brand-black pb-8">
              <h3 className="text-2xl font-bold text-brand-black mb-3">Rent Collection</h3>
              <p className="text-brand-silver-dark">Timely rent collection with accurate monthly accounting.</p>
            </div>
            <div className="border-b-2 border-brand-black pb-8">
              <h3 className="text-2xl font-bold text-brand-black mb-3">Maintenance Coordination</h3>
              <p className="text-brand-silver-dark">Prompt repair coordination through vetted vendors.</p>
            </div>
            <div className="border-b-2 border-brand-black pb-8">
              <h3 className="text-2xl font-bold text-brand-black mb-3">Financial Reporting</h3>
              <p className="text-brand-silver-dark">Monthly statements and year-end documentation for tax preparation.</p>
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
                We assess your property, review your objectives and develop a management plan.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-brand-silver mb-6">02</div>
              <h3 className="text-2xl font-bold text-brand-white mb-4">Onboarding</h3>
              <p className="text-brand-silver">
                We handle tenant placement, lease preparation and property documentation.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-brand-silver mb-6">03</div>
              <h3 className="text-2xl font-bold text-brand-white mb-4">Management</h3>
              <p className="text-brand-silver">
                We then manage daily operations, including rent, maintenance and tenant communication.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-brand-white py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">
            Looking for a property management partner?
          </h2>
          <p className="text-xl text-brand-silver-dark mb-12 max-w-2xl mx-auto">
            Contact us to discuss your property and how we can support your goals.
          </p>
          <Link
            href="/management/contact"
            className="inline-block px-8 py-4 bg-brand-black text-brand-white font-medium hover:bg-brand-silver-dark transition-colors"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </main>
  )
}
