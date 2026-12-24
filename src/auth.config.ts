import { NextResponse } from 'next/server'
import type { NextAuthConfig } from 'next-auth'

// Edge-safe config — no argon2, Prisma adapter or database imports.
// Shared by the full Auth.js instance and the middleware instance so both
// decode exactly the same session cookie with the same Auth.js logic.
const PUBLIC_WRITE_API_ROUTES = new Set([
  '/api/v1/forms/enquiry',
  '/api/v1/forms/careers',
  '/api/v1/forms/internship',
  '/api/v1/forms/webinar',
])

export const authConfig = {
  pages: { signIn: '/admin/login' },
  providers: [],
  session: { strategy: 'jwt' },
  callbacks: {
    authorized({ auth, request }) {
      const { pathname } = request.nextUrl

      // The login page is public; it performs its own server-side redirect
      // when a valid session is already present.
      if (pathname === '/admin/login') return true

      // All admin pages require a readable Auth.js session.
      if (pathname.startsWith('/admin')) return !!auth?.user

      // Public lead forms remain accessible without an admin session.
      if (PUBLIC_WRITE_API_ROUTES.has(pathname)) return true

      // Preserve the existing protection for mutating API requests while
      // allowing public GET endpoints.
      const isProtectedWrite =
        pathname.startsWith('/api/v1') &&
        request.method !== 'GET' &&
        request.method !== 'HEAD'

      if (isProtectedWrite && !auth?.user) {
        return NextResponse.json(
          { error: { code: 'UNAUTHORIZED', message: 'Authentication required.' } },
          { status: 401 },
        )
      }

      return true
    },
  },
} satisfies NextAuthConfig
