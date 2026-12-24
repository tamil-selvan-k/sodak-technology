import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

const SESSION_COOKIE_NAMES = [
  'authjs.session-token',
  '__Secure-authjs.session-token',
  'next-auth.session-token',
  '__Secure-next-auth.session-token',
]

function clearSessionCookies(response: NextResponse) {
  for (const name of SESSION_COOKIE_NAMES) {
    response.cookies.delete(name)
  }
  return response
}

function authUnavailableResponse(req: NextRequest, isAdminRoute: boolean) {
  console.error('[middleware] Authentication is unavailable: AUTH_SECRET/NEXTAUTH_SECRET is not configured.')

  // Keep protected routes closed, but return an actionable server response
  // instead of allowing an uncaught Edge middleware exception to become a 500.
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

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  const isAdminLoginPage = pathname === '/admin/login'
  const isAdminRoute = pathname.startsWith('/admin')
  const isPublicWriteApiRoute = [
    '/api/v1/forms/enquiry',
    '/api/v1/forms/careers',
    '/api/v1/forms/internship',
    '/api/v1/forms/webinar',
  ].includes(pathname)
  const isWriteApiRoute = pathname.startsWith('/api/v1') && req.method !== 'GET' && !isPublicWriteApiRoute

  if (!isAdminRoute && !isWriteApiRoute) return NextResponse.next()

  const secret = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET
  if (!secret) return authUnavailableResponse(req, isAdminRoute)

  // The login route is public, but it still needs the same configured secret
  // because the page checks whether an existing session is already active.
  if (isAdminLoginPage) return NextResponse.next()

  let token
  try {
    token = await getToken({ req, secret })
  } catch (error) {
    const reason = error instanceof Error ? error.message : 'Unknown token decoding error'
    console.error('[middleware] Failed to read the authentication token.', {
      pathname,
      reason,
    })

    if (isAdminRoute) {
      const loginUrl = new URL('/admin/login', req.url)
      loginUrl.searchParams.set('error', 'SessionInvalid')
      return clearSessionCookies(NextResponse.redirect(loginUrl))
    }

    return NextResponse.json(
      { error: { code: 'UNAUTHORIZED', message: 'Authentication required.' } },
      { status: 401 },
    )
  }

  if (!token) {
    if (isAdminRoute) {
      return NextResponse.redirect(new URL('/admin/login', req.url))
    }

    return NextResponse.json(
      { error: { code: 'UNAUTHORIZED', message: 'Authentication required.' } },
      { status: 401 },
    )
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/api/v1/:path*'],
}
