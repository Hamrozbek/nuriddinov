import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Portfoliomiz qo'llab-quvvatlaydigan tillar
const locales = ['uz', 'en'];
const defaultLocale = 'uz';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Agar URL'da til kodi bo'lsa (masalan: /uz, /en, /uz/about), middleware unga tegmaydi
    const pathnameHasLocale = locales.some(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    );

    if (pathnameHasLocale) return;

    // Agar til kodi yozilmagan bo'lsa (shunchaki localhost:3000 bo'lsa), default tilga yo'naltiramiz
    request.nextUrl.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(request.nextUrl);
}

export const config = {
    // Statik fayllar (rasmlar, ikonkar va ichki Next.js fayllari) middleware'dan mustasno
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|images|icons).*)',
    ],
};