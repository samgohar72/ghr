import type { Metadata } from 'next'

// Private helper page: hidden from search engines and not linked anywhere on the site
export const metadata: Metadata = {
  title: 'GHR Group',
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
