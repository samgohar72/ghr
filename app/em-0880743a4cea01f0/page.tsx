'use client'

import { useEffect, useState } from 'react'

const BASE_PATH = '/em-0880743a4cea01f0'
const FILES = [
  { label: 'Email signature size (300 px wide) \u2014 recommended', file: 'ghr-group-logo-signature.png' },
  { label: 'Full size (768 px wide)', file: 'ghr-group-logo.png' },
]

export default function EmailLogoPage() {
  const [origin, setOrigin] = useState('')
  const [copied, setCopied] = useState('')

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  const copy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(url)
      setTimeout(() => setCopied(''), 2000)
    } catch {}
  }

  return (
    <main className="min-h-screen bg-brand-white py-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <img
          src={`${BASE_PATH}/ghr-group-logo-signature.png`}
          alt="GHR Group"
          width={300}
          className="mx-auto mb-12"
        />
        <div className="space-y-6">
          {FILES.map(({ label, file }) => {
            const url = `${origin}${BASE_PATH}/${file}`
            return (
              <div key={file} className="border-2 border-brand-black p-4">
                <p className="text-sm font-medium text-brand-silver-dark mb-2">{label}</p>
                <p className="break-all text-brand-black mb-3">{url}</p>
                <button
                  type="button"
                  onClick={() => copy(url)}
                  className="px-4 py-2 bg-brand-black text-brand-white text-sm font-medium"
                >
                  {copied === url ? 'Copied' : 'Copy link'}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </main>
  )
}
