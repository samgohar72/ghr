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
                  New homes, commercial buildings and renovations across New Jersey.
                </p>
                <div className="flex items-center text-brand-black font-medium group-hover:translate-x-2 transition-transform">
                  <span className="mr-2">Visit</span>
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
                  Day-to-day management for property owners, and a responsive landlord for tenants.
                </p>
                <div className="flex items-center text-brand-black font-medium group-hover:translate-x-2 transition-transform">
                  <span className="mr-2">Visit</span>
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
                  We buy and improve commercial and multi-family property. Have one to show us?
                </p>
                <div className="flex items-center text-brand-black font-medium group-hover:translate-x-2 transition-transform">
                  <span className="mr-2">Visit</span>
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
              GHR Group is a New Jersey real estate and construction company with three arms: we build, we manage, and we invest. Keeping all three under one roof means a property can move from the first plans to long-term ownership without being handed off to strangers along the way.
            </p>
          </div>
        </div>
      </section>

      {/* Start Here */}
      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-white mb-4 text-center">
            Where would you like to start?
          </h2>
          <p className="text-xl text-brand-silver mb-16 text-center max-w-2xl mx-auto">
            Pick the one that sounds like you, and we&apos;ll take it from there.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              {
                prompt: 'I want to build or renovate',
                detail: 'Tell us about the project and the property.',
                href: '/construction/contact',
                cta: 'Talk to Construction',
              },
              {
                prompt: 'I need a property managed',
                detail: 'Tell us what you own and what you want from it.',
                href: '/management/contact',
                cta: 'Talk to Management',
              },
              {
                prompt: 'I have a deal to show you',
                detail: 'Send the address and the basics. We keep it confidential.',
                href: '/equities/submit',
                cta: 'Talk to Equities',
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