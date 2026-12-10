'use client'

import Link from 'next/link'
import { ArrowRight, Building2, Home, TrendingUp } from 'lucide-react'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center bg-brand-black">
        <div className="text-center px-4">
          <img
            src="https://customer-assets-lqy194kg.emergentagent.net/job_ghr-multi-brand/artifacts/5c38c3d14c859720_Gemini_Generated_Image_hzk4oshzk4oshzk4.png"
            alt="GHR Group"
            className="w-56 sm:w-72 md:w-96 mx-auto mb-8 md:mb-12 animate-logo-fade-in motion-reduce:animate-none"
          />
          <p className="text-2xl md:text-3xl text-brand-silver">
            Building. Managing. Growing.
          </p>
        </div>
      </section>

      {/* Three Company Cards */}
      <section className="bg-brand-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* GHR Construction */}
            <Link href="/construction" className="group">
              <div className="border-t-4 border-brand-black p-8 md:p-12 hover:bg-[#EDE8DF] transition-colors">
                <Building2 className="w-12 h-12 text-brand-black mb-6" />
                <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-4">
                  GHR Construction
                </h2>
                <p className="text-xl text-brand-silver-dark mb-8">
                  Residential and commercial construction, renovations and design-build services across New Jersey.
                </p>
                <div className="flex items-center text-brand-black font-medium group-hover:translate-x-2 transition-transform">
                  <span className="mr-2">Explore</span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>

            {/* GHR Management */}
            <Link href="/management" className="group">
              <div className="border-t-4 border-brand-black p-8 md:p-12 hover:bg-[#EDE8DF] transition-colors">
                <Home className="w-12 h-12 text-brand-black mb-6" />
                <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-4">
                  GHR Management
                </h2>
                <p className="text-xl text-brand-silver-dark mb-8">
                  Full-service property management for owners, with responsive support for tenants.
                </p>
                <div className="flex items-center text-brand-black font-medium group-hover:translate-x-2 transition-transform">
                  <span className="mr-2">Explore</span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>

            {/* GHR Equities */}
            <Link href="/equities" className="group">
              <div className="border-t-4 border-brand-black p-8 md:p-12 hover:bg-[#EDE8DF] transition-colors">
                <TrendingUp className="w-12 h-12 text-brand-black mb-6" />
                <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-4">
                  GHR Equities
                </h2>
                <p className="text-xl text-brand-silver-dark mb-8">
                  Acquisition and repositioning of commercial and multi-family property in New Jersey.
                </p>
                <div className="flex items-center text-brand-black font-medium group-hover:translate-x-2 transition-transform">
                  <span className="mr-2">Explore</span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-brand-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-8">
              About GHR Group
            </h2>
            <p className="text-lg text-brand-silver-dark leading-relaxed">
              GHR Group is a New Jersey real estate and construction company with three divisions: construction, property management and real estate investment. Operating all three together allows a property to move from planning and construction through management and long-term ownership with a single, accountable team.
            </p>
          </div>
        </div>
      </section>

      {/* Start Here */}
      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-white mb-4 text-center">
            How Can We Help?
          </h2>
          <p className="text-xl text-brand-silver mb-16 text-center max-w-2xl mx-auto">
            Select the area that best matches your needs and we will direct you to the right team.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              {
                prompt: 'Construction & Renovation',
                detail: 'Tell us about your project and property.',
                href: '/construction/contact',
                cta: 'Contact Construction',
              },
              {
                prompt: 'Property Management',
                detail: 'Tell us about your property and your objectives.',
                href: '/management/contact',
                cta: 'Contact Management',
              },
              {
                prompt: 'Acquisitions',
                detail: 'Submit a property for our consideration. All submissions are kept confidential.',
                href: '/equities/submit',
                cta: 'Contact Equities',
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group border-2 border-brand-silver-dark p-8 hover:border-brand-white transition-colors flex flex-col"
              >
                <h3 className="text-2xl font-bold text-brand-white mb-3">{item.prompt}</h3>
                <p className="text-brand-silver mb-8 flex-1">{item.detail}</p>
                <span className="inline-flex items-center text-brand-white font-medium">
                  {item.cta}
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}