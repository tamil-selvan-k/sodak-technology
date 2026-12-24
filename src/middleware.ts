import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import NextAuth from 'next-auth'
import { authConfig } from './auth.config'

// Use Auth.js's middleware session reader instead of calling getToken()
// independently. This keeps cookie naming, secure-cookie selection, JWE
// decoding and session interpretation aligned with auth() in Server Components.
const { auth } = NextAuth(authConfig)

export async function middleware(req: NextRequest) {
  const secret = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET

  // Auth.js requires a stable secret in production. Do not allow an uncaught
  // missing-secret error to surface as Vercel MIDDLEWARE_INVOCATION_FAILED.
  if (!secret) {
    console.error('[middleware] AUTH_SECRET/NEXTAUTH_SECRET is not configured.')
    return NextResponse.json(
      {
        error: {
          code: 'AUTH_CONFIGURATION_ERROR',
          message: 'Authentication is temporarily unavailable. Please contact the site administrator.',
        },
      },
      { status: 503 },
    )
  }

  try {
    return await auth(req)
  } catch (error) {
    console.error('[middleware] Auth.js session validation failed.', {
      pathname: req.nextUrl.pathname,
      reason: error instanceof Error ? error.message : 'Unknown authentication error',
    })

    // Fail closed. A transient auth failure must never grant access to admin
    // pages or protected write APIs, and it must not bounce between login and
    // admin pages indefinitely.
    return NextResponse.json(
      {
        error: {
          code: 'AUTH_VALIDATION_UNAVAILABLE',
          message: 'Authentication could not be validated. Please reload and try again.',
        },
      },
      { status: 503 },
    )
  }
}

export const config = {
  matcher: ['/admin/:path*', '/api/v1/:path*'],
}
