import { NextRequest, NextResponse } from 'next/server';
import { createAuthClient, isAdmin, unauthorized } from './lib/adminAuth';

const READ_METHODS = ['GET', 'HEAD', 'OPTIONS'];

// Anyone may read candidates. Every other request under /api/talents needs an
// admin, including routes that are added later.
export async function middleware(req: NextRequest) {
  if (READ_METHODS.includes(req.method)) return NextResponse.next();

  let res = NextResponse.next({ request: req });
  const supabase = createAuthClient({
    getAll: () => req.cookies.getAll(),
    setAll: (cookiesToSet, headers) => {
      cookiesToSet.forEach(({ name, value }) => req.cookies.set(name, value));
      res = NextResponse.next({ request: req });
      cookiesToSet.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      Object.entries(headers).forEach(([key, value]) => res.headers.set(key, value));
    },
  });

  const { data } = await supabase.auth.getUser();
  return isAdmin(data.user) ? res : unauthorized();
}

export const config = { matcher: '/api/talents/:path*' };
