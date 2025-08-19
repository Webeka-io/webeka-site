// src/middleware.ts
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

// Map domaines -> dossiers dans /app/sites/
const HOST_TO_BASE: Record<string, string> = {
  'barber.fr': '/sites/barbershop',
  'gentleman.fr': '/sites/coiffeur',
  'cuts.fr': '/sites/site-a',   // ou '/sites/site-b' selon ton besoin
}

// (Optionnel) redirection www -> apex
function redirectWwwToApex(req: NextRequest, host: string) {
  if (host.startsWith('www.')) {
    const apex = host.slice(4)
    const url = new URL(req.url)
    url.host = apex
    return NextResponse.redirect(url, 308)
  }
  return null
}

export function middleware(req: NextRequest) {
  const url = req.nextUrl
  let host = (req.headers.get('host') || '').toLowerCase()
  host = host.replace(/:\d+$/, '') // enlève un éventuel port

  // Exclusions
  const excluded = [
    '/_next/', '/favicon.ico', '/robots.txt', '/sitemap.xml',
    '/manifest.webmanifest', '/static/', '/images/', '/fonts/',
  ]
  if (excluded.some(p => url.pathname.startsWith(p))) {
    return NextResponse.next()
  }

  // www -> apex
  const wwwRedirect = redirectWwwToApex(req, host)
  if (wwwRedirect) return wwwRedirect

  // Réécriture selon le domaine
  const base = HOST_TO_BASE[host]
  if (base && !url.pathname.startsWith(base)) {
    url.pathname = base + url.pathname
    return NextResponse.rewrite(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|manifest.webmanifest|static|images|fonts).*)',
    // décommente si tes /api doivent aussi être multi-tenant :
    // '/api/:path*',
  ],
}
