'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export default function ConstructionHome() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-brand-black py-32 md:py-48">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <img
              src="https://customer-assets-lqy194kg.emergentagent.net/job_ghr-multi-brand/artifacts/f75238abfe62d5b2_Gemini_Generated_Image_r08nhbr08nhbr08n.png"
              alt="GHR Construction"
              className="w-56 sm:w-72 md:w-96 -ml-6 md:-ml-10 mb-8 md:mb-12 animate-logo-fade-in motion-reduce:animate-none"
            />
            <h1 className="text-5xl md:text-7xl font-bold text-brand-white mb-6">
              Built right.
              <br />
              Built to last.
            </h1>
            <p className="text-xl md:text-2xl text-brand-silver mb-12">
              Residential and commercial construction across New Jersey, from new homes to renovations.
            </p>
            <Link
              href="/construction/contact"
              className="inline-block px-8 py-4 bg-brand-white text-brand-black font-medium border-2 border-brand-white hover:bg-brand-black hover:text-brand-white transition-colors"
            >
              Tell Us About Your Project →
            </Link>
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="bg-brand-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            <div className="border-b-2 border-brand-black pb-8">
              <h3 className="text-2xl font-bold text-brand-black mb-3">New Home Construction</h3>
              <p className="text-brand-silver-dark">Custom homes, planned around how you actually live.</p>
            </div>
            <div className="border-b-2 border-brand-black pb-8">
              <h3 className="text-2xl font-bold text-brand-black mb-3">Commercial Builds</h3>
              <p className="text-brand-silver-dark">Offices, retail and multi-tenant buildings, built from the ground up.</p>
            </div>
            <div className="border-b-2 border-brand-black pb-8">
              <h3 className="text-2xl font-bold text-brand-black mb-3">Home Renovations</h3>
              <p className="text-brand-silver-dark">Kitchens, baths, additions and whole-house remodels.</p>
            </div>
            <div className="border-b-2 border-brand-black pb-8">
              <h3 className="text-2xl font-bold text-brand-black mb-3">Design-Build</h3>
              <p className="text-brand-silver-dark">One team handles the design and the build, under one contract.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why GHR Construction */}
      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-white mb-16 text-center">
            Why GHR Construction
          </h2>
          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <div className="text-center">
              <CheckCircle2 className="w-12 h-12 text-brand-white mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-brand-white mb-4">Licensed & Insured</h3>
              <p className="text-brand-silver">
                Licensed contractors with proper insurance coverage on every job.
              </p>
            </div>
            <div className="text-center">
              <CheckCircle2 className="w-12 h-12 text-brand-white mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-brand-white mb-4">20+ Years Combined Experience</h3>
              <p className="text-brand-silver">
                Our team has built homes and commercial space for a long time, and it shows in the details.
              </p>
            </div>
            <div className="text-center">
              <CheckCircle2 className="w-12 h-12 text-brand-white mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-brand-white mb-4">Clear Schedules</h3>
              <p className="text-brand-silver">
                You get a realistic timeline up front, and we tell you early if something shifts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-white mb-6">
            Planning a build or a renovation?
          </h2>
          <p className="text-xl text-brand-silver mb-12 max-w-2xl mx-auto">
            Tell us what you have in mind and we'll talk through what it would take.
          </p>
          <Link
            href="/construction/contact"
            className="inline-block px-8 py-4 bg-brand-white text-brand-black font-medium hover:bg-brand-black hover:text-brand-white border-2 border-brand-white transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  )
}