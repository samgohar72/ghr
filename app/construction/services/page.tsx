'use client'

import { CheckCircle2 } from 'lucide-react'

export default function ConstructionServices() {
  const services = [
    {
      number: '01',
      title: 'Residential Construction',
      description: 'We specialize in building custom homes that reflect your unique lifestyle and preferences. From initial concept through final walkthrough, our team manages every detail of your residential construction project.',
      offerings: [
        'Custom new home construction',
        'Single-family and multi-family homes',
        'Foundation to finish carpentry',
        'Energy-efficient building practices',
        'Quality materials and craftsmanship',
      ],
    },
    {
      number: '02',
      title: 'Commercial Construction',
      description: 'Our commercial construction services deliver functional, attractive spaces for businesses of all sizes. We understand the importance of timelines and budgets in commercial projects.',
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
      description: 'Transform your existing space with our comprehensive renovation services. Whether it\'s a single room or a whole-house remodel, we bring fresh life to your property.',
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
      description: 'Streamline your construction project with our integrated design-build approach. One team, one contract, seamless execution from concept to completion.',
      offerings: [
        'Collaborative design process',
        'Value engineering',
        'Single point of accountability',
        'Faster project delivery',
        'Cost transparency',
      ],
    },
    {
      number: '05',
      title: 'Project Management',
      description: 'Keep your project on schedule and on budget with dedicated construction project management. We coordinate trades, vendors, and timelines so you have a single point of contact from planning through closeout.',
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
            Comprehensive construction solutions tailored to your needs.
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