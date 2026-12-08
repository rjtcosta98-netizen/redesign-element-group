import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Site em manutenção: todas as páginas mostram /manutencao. Pôr a false e
// publicar para reabrir o site.
const MANUTENCAO = true

// Continuam a responder durante a manutenção: a API (o formulário «Avisa-me»
// usa /api/subscribe), ficheiros com extensão (robots.txt, sitemap.xml,
// imagens), as imagens OG e as páginas legais, que o consentimento e a lei
// exigem acessíveis.
const FORA_DA_MANUTENCAO =
  /^\/(api\/|politica-de-privacidade|politica-de-cookies|termos-e-condicoes|resolucao-de-litigios|subprocessadores)|\.[a-z0-9]+$|(opengraph|twitter)-image/i

// Per-request nonce for CSP script-src — lets us drop 'unsafe-inline' for
// scripts (the main XSS-relevant directive) while 'strict-dynamic' keeps
// Next.js's own runtime-injected chunks trusted without per-chunk nonces.
// style-src keeps 'unsafe-inline': inline style="" attributes (used all over
// the UI) aren't covered by CSP nonces, only by 'unsafe-inline'/'unsafe-hashes'.
export function middleware(request: NextRequest) {
  const nonce = crypto.randomUUID().replace(/-/g, '')

  // Next.js dev (HMR / React Refresh) evaluates strings as JS, which needs
  // 'unsafe-eval'. Only enabled outside production so the prod CSP stays strict.
  const devEval = process.env.NODE_ENV !== 'production' ? " 'unsafe-eval'" : ''

  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${devEval} https://challenges.cloudflare.com https://www.googletagmanager.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    "connect-src 'self' https://*.supabase.co https://challenges.cloudflare.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
    "frame-src https://www.openstreetmap.org https://challenges.cloudflare.com",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ')

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-nonce', nonce)
  requestHeaders.set('Content-Security-Policy', csp)
  // Só o middleware o pode pôr: o que vier do cliente não conta.
  requestHeaders.delete('x-manutencao')

  if (MANUTENCAO && !FORA_DA_MANUTENCAO.test(request.nextUrl.pathname)) {
    // O layout lê este cabeçalho para esconder o menu e o rodapé.
    requestHeaders.set('x-manutencao', '1')
    // 503 + Retry-After: o Google trata como paragem temporária e não troca as
    // páginas indexadas pela de manutenção.
    const response = NextResponse.rewrite(new URL('/manutencao', request.url), {
      status: 503,
      request: { headers: requestHeaders },
    })
    response.headers.set('Content-Security-Policy', csp)
    response.headers.set('Retry-After', '86400')
    response.headers.set('Cache-Control', 'no-store')
    return response
  }

  const response = NextResponse.next({ request: { headers: requestHeaders } })
  response.headers.set('Content-Security-Policy', csp)
  return response
}

export const config = {
  matcher: [
    // Run on everything except static assets and image optimization requests.
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
