'use client'

export default function ManagementServices() {
  const services = [
    {
      title: 'Residential Management',
      description: 'For single-family homes, condos and small multi-family buildings. We find the tenants, collect the rent and deal with the repairs, so you don’t have to.',
      features: [
        'Tenant screening and placement',
        'Lease preparation and renewal',
        'Rent collection and accounting',
        'Property inspections',
        'Maintenance coordination',
        'Support for tenants when they need it',
      ],
    },
    {
      title: 'Commercial Management',
      description: 'For retail, office and mixed-use buildings. The goal is simple: keep the space full, keep the tenants happy and protect what the building is worth.',
      features: [
        'Tenant acquisition and retention',
        'Commercial lease administration',
        'CAM reconciliation',
        'Vendor and contractor management',
        'Property compliance',
        'Financial analysis and reporting',
      ],
    },
    {
      title: 'Short-Term / Vacation Rental',
      description: 'Short-term rentals run on good reviews and quick turnarounds. We handle the bookings, the guests and the cleaning schedule.',
      features: [
        'Listing optimization',
        'Pricing that follows demand',
        'Guest communication',
        'Turnover and cleaning coordination',
        'Review management',
        'Revenue reporting',
      ],
    },
    {
      title: 'HOA Management',
      description: 'Support for the boards of residential communities, condominiums and mixed-use developments, from the budget to the board meeting.',
      features: [
        'Board meeting coordination',
        'Budget preparation and management',
        'Violation tracking and enforcement',
        'Vendor management',
        'Community communication',
        'Financial reporting',
      ],
    },
  ]

  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="bg-brand-black py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-brand-white mb-6">
            Management Services
          </h1>
          <p className="text-xl text-brand-silver max-w-3xl">
            Management for homes, commercial buildings, short-term rentals and associations.
          </p>
        </div>
      </section>

      {/* Services */}
      {services.map((service, idx) => (
        <section
          key={idx}
          className={`py-20 md:py-32 ${idx % 2 === 0 ? 'bg-brand-white' : 'bg-brand-black'}`}
        >
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
                idx % 2 === 0 ? 'text-brand-black' : 'text-brand-white'
              }`}>
                {service.title}
              </h2>
              <p className={`text-lg mb-8 leading-relaxed ${
                idx % 2 === 0 ? 'text-brand-silver-dark' : 'text-brand-silver'
              }`}>
                {service.description}
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {service.features.map((feature, i) => (
                  <div key={i} className="flex items-center">
                    <div className={`w-2 h-2 mr-3 ${
                      idx % 2 === 0 ? 'bg-brand-black' : 'bg-brand-white'
                    }`}></div>
                    <span className={idx % 2 === 0 ? 'text-brand-black' : 'text-brand-white'}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}
    </main>
  )
}
