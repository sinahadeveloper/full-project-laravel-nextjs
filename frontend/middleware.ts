import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

export async function middleware(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.next();
  }

  const sessionResponse = await fetch(`${API_BASE_URL}/api/auth/session`, {
    headers: {
      cookie: request.headers.get('cookie') ?? '',
      accept: 'application/json',
    },
  });

  if (sessionResponse.ok) {
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL('/login', request.url));
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
