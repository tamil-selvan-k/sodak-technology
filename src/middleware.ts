import { NextResponse } from 'next/server'
import type { NextFetchEvent, NextRequest } from 'next/server'
import NextAuth from 'next-auth'
import { authConfig } from './auth.config'

// Use Auth.js's own session reader instead of calling getToken() separately.
// This keeps cookie naming, secure-cookie selection, JWE decoding and session
// interpretation aligned with auth() in Server Components.
const { auth } = NextAuth(authConfig)
// Invoke auth with the raw NextRequest. Wrapping it in a custom handler would
// bypass Auth.js's `authorized` result and accidentally allow every request.
const runAuthMiddleware = auth as unknown as (
  req: NextRequest,
  event: NextFetchEvent,
) => Promise<Response>

export async function middleware(req: NextRequest, event: NextFetchEvent) {
  const { pathname } = req.nextUrl
  const isAdminRoute = pathname.startsWith('/admin')
  const isPublicWriteApiRoute = new Set([
    '/api/v1/forms/enquiry',
    '/api/v1/forms/careers',
    '/api/v1/forms/internship',
    '/api/v1/forms/webinar',
  ]).has(pathname)
  const isProtectedApiWrite =
    pathname.startsWith('/api/v1') &&
    req.method !== 'GET' &&
    req.method !== 'HEAD' &&
    !isPublicWriteApiRoute

  // Preserve public GET endpoints and public enquiry forms without invoking
  // Auth.js at all. Only admin routes and protected API writes need a session.
  if (!isAdminRoute && !isProtectedApiWrite) return NextResponse.next()

  const secret = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET

  // Auth.js requires a stable production secret. Check before invoking its
  // middleware so a missing variable cannot become an uncaught Edge exception.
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
    return await runAuthMiddleware(req, event)
  } catch (error) {
    console.error('[middleware] Auth.js session validation failed.', {
      pathname: req.nextUrl.pathname,
      reason: error instanceof Error ? error.message : 'Unknown authentication error',
    })

    // Fail closed; never grant access when the session cannot be validated.
    // A controlled 503 also avoids redirecting repeatedly on auth failures.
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
