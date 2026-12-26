import { createServerClient, type CookieOptions } from '@supabase/ssr';
import type { User } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

type CookieToSet = { name: string; value: string; options: CookieOptions };

export type CookieStore = {
  getAll: () => { name: string; value: string }[];
  setAll: (cookiesToSet: CookieToSet[], headers: Record<string, string>) => void;
};

// Staff are signed out after 12 hours without activity.
const SESSION_SECONDS = 60 * 60 * 12;

export function createAuthClient(store: CookieStore) {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookieOptions: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
      },
      cookies: {
        getAll: store.getAll,
        // @supabase/ssr always writes a 400-day maxAge, so shorten it here.
        // A maxAge of 0 deletes the cookie and must stay as it is.
        setAll: (cookiesToSet, headers) =>
          store.setAll(
            cookiesToSet.map(({ name, value, options }) => ({
              name,
              value,
              options: options.maxAge ? { ...options, maxAge: SESSION_SECONDS } : options,
            })),
            headers
          ),
      },
    }
  );
}

/** Auth client for route handlers, which may both read and set cookies. */
export function createRouteAuthClient() {
  const cookieStore = cookies();
  return createAuthClient({
    getAll: () => cookieStore.getAll(),
    setAll: (cookiesToSet) =>
      cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options)),
  });
}

/**
 * The role lives in app_metadata because users cannot change that themselves.
 * Being signed in is not enough: anyone may be able to create an account.
 */
export function isAdmin(user: User | null | undefined): boolean {
  return user?.app_metadata?.role === 'admin';
}

/** Returns an error response when the caller is not an admin, otherwise null. */
export async function requireAdmin(): Promise<NextResponse | null> {
  const { data } = await createRouteAuthClient().auth.getUser();
  return isAdmin(data.user) ? null : unauthorized();
}

export function unauthorized() {
  return NextResponse.json({ error: 'Please log in as an admin.' }, { status: 401 });
}
