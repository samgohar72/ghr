'use client'

import { CheckCircle2 } from 'lucide-react'

export default function ConstructionServices() {
  const services = [
    {
      number: '01',
      title: 'Residential Construction',
      description: 'We build custom homes around the way you live. From the first sketch to the final walkthrough, one team stays with your project and answers your calls.',
      offerings: [
        'Custom new home construction',
        'Single-family and multi-family homes',
        'Foundation to finish carpentry',
        'Energy-efficient building methods',
        'Good materials and careful craftsmanship',
      ],
    },
    {
      number: '02',
      title: 'Commercial Construction',
      description: 'Commercial work lives and dies by the schedule and the budget, so we plan around both from day one. We build spaces that work for the business that will use them.',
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
      description: 'Whether it\'s one room or the whole house, we\'ll tell you honestly what the work involves, what it will cost, and how long you\'ll be living around it.',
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
      description: 'Design and construction under one roof. You deal with one team and one contract, and the people drawing the plans are in the same conversation as the people building them.',
      offerings: [
        'Collaborative design process',
        'Value engineering to keep costs in check',
        'One team accountable for the result',
        'Faster project delivery',
        'Clear, itemized costs',
      ],
    },
    {
      number: '05',
      title: 'Project Management',
      description: 'If you already have plans or a contractor, we can run the project for you. We coordinate the trades, watch the budget and the schedule, and give you one person to call.',
      offerings: [
        'Owner\'s representation',
        'Budgeting, scheduling, and cost control',
        'Contractor and subcontractor coordination',
        'Permitting and inspection oversight',
        'Regular progress updates and site visits',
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
            What we build, and how we work.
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