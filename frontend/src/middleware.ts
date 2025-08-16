import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const supportedLocales = ['az', 'en', 'tr'];
const protectedRoutes = ['/dashboard']; 
const publicOnlyRoutes = ['/login', '/register']; 

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  const refreshToken = request.cookies.get('refresh_token')?.value;

  const pathnameParts = pathname.split('/');
  const lang = pathnameParts[1];

  if (!supportedLocales.includes(lang)) {
    const langFromCookie = request.cookies.get('lang')?.value || "en";
    const defaultLocale = langFromCookie;
    const newUrl = request.nextUrl.clone();
    newUrl.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(newUrl);
  }
  const pathnameWithoutLang = pathname.substring(pathname.indexOf('/', 1));


  if (protectedRoutes.some(route => pathnameWithoutLang.startsWith(route)) && !refreshToken) {
    const loginUrl = new URL(`/${lang}/login`, request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (publicOnlyRoutes.includes(pathnameWithoutLang) && refreshToken) {
    const dashboardUrl = new URL(`/${lang}/dashboard`, request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
  '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};