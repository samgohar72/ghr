'use client'

import { CheckCircle2 } from 'lucide-react'

export default function ConstructionServices() {
  const services = [
    {
      number: '01',
      title: 'Residential Construction',
      description: 'We build custom homes tailored to each client’s needs and lifestyle. From initial design through final walkthrough, a dedicated team manages every phase of the project.',
      offerings: [
        'Custom new home construction',
        'Single-family and multi-family homes',
        'Foundation to finish carpentry',
        'Energy-efficient building methods',
        'Quality materials and skilled craftsmanship',
      ],
    },
    {
      number: '02',
      title: 'Commercial Construction',
      description: 'Commercial projects depend on disciplined scheduling and budget control. We plan around both from the outset and build spaces that serve the businesses that occupy them.',
      offerings: [
        'Office buildings and retail spaces',
        'Multi-tenant commercial properties',
        'Tenant improvements',
        'Ground-up construction',
        'ADA compliance and code requirements',
      ],
    },
    {
      number: '03',
      title: 'Renovations & Remodeling',
      description: 'From a single room to a whole-house renovation, we provide clear scopes, transparent pricing and realistic timelines.',
      offerings: [
        'Kitchen and bathroom remodels',
        'Basement finishing',
        'Room additions',
        'Interior and exterior updates',
        'Structural modifications',
      ],
    },
    {
      number: '04',
      title: 'Design-Build Projects',
      description: 'An integrated approach that combines design and construction under one contract, improving coordination, cost control and speed of delivery.',
      offerings: [
        'Collaborative design process',
        'Value engineering',
        'Single point of accountability',
        'Faster project delivery',
        'Transparent cost reporting',
      ],
    },
    {
      number: '05',
      title: 'Project Management',
      description: 'For owners with existing plans or contractors, we provide project management: coordinating trades, controlling budget and schedule, and serving as your single point of contact.',
      offerings: [
        'Owner\'s representation',
        'Budgeting, scheduling, and cost control',
        'Contractor and subcontractor coordination',
        'Permitting and inspection oversight',
        'Regular progress reporting and site oversight',
      ],
    },
  ]

  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-brand-white mb-6 max-w-4xl">
            Our Services
          </h1>
          <p className="text-xl text-brand-silver max-w-3xl">
            Construction services for residential and commercial clients.
          </p>
        </div>
      </section>

      {/* Services */}
      {services.map((service, idx) => (
        <section
          key={idx}
          className={`py-16 md:py-32 ${idx % 2 === 0 ? 'bg-brand-white' : 'bg-brand-black'}`}
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-6xl md:text-8xl font-bold mb-6" 
                   style={{ color: idx % 2 === 0 ? '#D4D4D4' : '#707070' }}>
                {service.number}
              </div>
              <h2 className={`text-3xl md:text-5xl font-bold mb-6 ${idx % 2 === 0 ? 'text-brand-black' : 'text-brand-white'}`}>
                {service.title}
              </h2>
              <p className={`text-base md:text-lg mb-8 leading-relaxed ${idx % 2 === 0 ? 'text-brand-silver-dark' : 'text-brand-silver'}`}>
                {service.description}
              </p>
              <ul className="space-y-3">
                {service.offerings.map((offering, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className={`w-5 h-5 mt-1 mr-3 flex-shrink-0 ${idx % 2 === 0 ? 'text-brand-black' : 'text-brand-white'}`} />
                    <span className={idx % 2 === 0 ? 'text-brand-black' : 'text-brand-white'}>{offering}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
    </main>
  )
}