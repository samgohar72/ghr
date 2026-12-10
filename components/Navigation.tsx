'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const isConstruction = pathname?.startsWith('/construction')
  const isManagement = pathname?.startsWith('/management')
  const isEquities = pathname?.startsWith('/equities')

  const divisionLinks = [
    { href: '/construction', label: 'Construction' },
    { href: '/management', label: 'Management' },
    { href: '/equities', label: 'Equities' },
  ]

  const getNavLinks = () => {
    if (isConstruction) {
      return [
        { href: '/construction', label: 'Home' },
        { href: '/construction/services', label: 'Services' },
        { href: '/construction/about', label: 'About' },
        { href: '/construction/contact', label: 'Contact & Inquiries' },
      ]
    }
    if (isManagement) {
      return [
        { href: '/management', label: 'Home' },
        { href: '/management/services', label: 'Services' },
        { href: '/management/owners', label: 'Owners' },
        { href: '/management/tenants', label: 'Tenants' },
        { href: '/management/contact', label: 'Contact' },
      ]
    }
    if (isEquities) {
      return [
        { href: '/equities', label: 'Home' },
        { href: '/equities/criteria', label: 'Criteria' },
        { href: '/equities/submit', label: 'Submit a Deal' },
        { href: '/equities/contact', label: 'Contact' },
      ]
    }
    return [
      { href: '/', label: 'Home' },
      ...divisionLinks,
      { href: '/contact', label: 'Contact' },
    ]
  }

  const navLinks = getNavLinks()
  const isDivisionPage = isConstruction || isManagement || isEquities

  return (
    <>
      <nav className="sticky top-0 z-50 bg-[#0A0A0A] border-b border-brand-silver-light">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-brand-white font-bold text-xl flex items-center">
              {isConstruction || isManagement || isEquities ? (
                '← GHR'
              ) : (
                <img
                  src="https://customer-assets-lqy194kg.emergentagent.net/job_ghr-multi-brand/artifacts/5c38c3d14c859720_Gemini_Generated_Image_hzk4oshzk4oshzk4.png"
                  alt="GHR Group"
                  className="h-14 w-auto drop-shadow-logo-sm"
                />
              )}
            </Link>
            
            {navLinks.length > 0 && (
              <>
                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`text-sm font-medium transition-colors ${
                        pathname === link.href
                          ? 'text-brand-white'
                          : 'text-brand-silver hover:text-brand-white'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden text-brand-white"
                  aria-label="Toggle menu"
                >
                  {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && navLinks.length > 0 && (
        <div className="fixed inset-0 z-40 bg-brand-black md:hidden overflow-y-auto pt-16">
          <div className="flex flex-col items-center justify-center min-h-full py-10 space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-2xl font-medium transition-colors ${
                  pathname === link.href
                    ? 'text-brand-white'
                    : 'text-brand-silver hover:text-brand-white'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {isDivisionPage && (
              <>
                <div className="w-16 border-t border-brand-silver-light my-2" />
                <p className="text-xs uppercase tracking-widest text-brand-silver-dark">GHR Group</p>
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xl font-medium text-brand-silver hover:text-brand-white transition-colors"
                >
                  Group Home
                </Link>
                {divisionLinks.map((link) => {
                  const active = pathname?.startsWith(link.href)
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-xl font-medium transition-colors ${
                        active ? 'text-brand-white' : 'text-brand-silver hover:text-brand-white'
                      }`}
                    >
                      {link.label}
                    </Link>
                  )
                })}
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}