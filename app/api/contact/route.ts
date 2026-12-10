import { NextResponse } from 'next/server'
import { Resend } from 'resend'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const DIVISIONS: Record<string, string> = {
  group: 'GHR Group',
  construction: 'GHR Construction',
  management: 'GHR Management',
  equities: 'GHR Equities',
}

// Very small in-memory rate limit (per server instance) to reduce abuse
const hits = new Map<string, number[]>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_HITS = 5

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_HITS
}

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export async function POST(request: Request) {
  try {
    let body: any
    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    // Honeypot: real visitors never fill this hidden field
    if (str(body?.website)) {
      return NextResponse.json({ ok: true }, { status: 201 })
    }

    const name = str(body?.name)
    const email = str(body?.email)
    const phone = str(body?.phone)
    const message = str(body?.message)
    const division = DIVISIONS[str(body?.division)] || DIVISIONS.group

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (
      !name || name.length > 100 ||
      !emailOk || email.length > 254 ||
      phone.length > 40 ||
      message.length < 10 || message.length > 5000
    ) {
      return NextResponse.json(
        { error: 'Please complete name, a valid email, and a message of at least 10 characters.' },
        { status: 400 }
      )
    }

    const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim()
    if (rateLimited(ip)) {
      return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 })
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.error('RESEND_API_KEY is not configured')
      return NextResponse.json({ error: 'Email service is not configured.' }, { status: 500 })
    }

    const from = process.env.RESEND_FROM || 'GHR Website <onboarding@resend.dev>'
    const to = process.env.CONTACT_RECIPIENT || 'sam@ghrgrp.com'

    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `[${division}] New website inquiry from ${name}`,
      text: [
        `Division: ${division}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || 'Not provided'}`,
        '',
        'Message:',
        message,
      ].join('\n'),
    })

    if (error) {
      console.error('Resend send failed:', error)
      return NextResponse.json({ error: 'Could not send your message. Please call or email us directly.' }, { status: 502 })
    }

    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (err) {
    console.error('Contact route failed:', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
