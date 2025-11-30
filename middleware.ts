import { NextRequest, NextResponse } from 'next/server';
import { unAuthenticatedRoutes } from './constants/routes';
import { AUTH_COOKIES } from './lib/cookies';

export function middleware(request: NextRequest) {
  // Check if user is authenticated by looking for auth token in cookies
  const token = request.cookies.get(AUTH_COOKIES)?.value;
  const isAuthenticated = !!token;

  const { pathname } = request.nextUrl;

  // Check if current route is in unauthenticated routes
  const isPublicRoute = unAuthenticatedRoutes.some(route =>
    pathname.startsWith(route.path)
  );

  // If not authenticated and trying to access protected route
  if (!isAuthenticated && !isPublicRoute) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If authenticated and trying to access login/register, redirect to dashboard
  if (isAuthenticated && isPublicRoute) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)'],
};
