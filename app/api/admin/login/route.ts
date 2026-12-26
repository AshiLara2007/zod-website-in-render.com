import { NextRequest, NextResponse } from 'next/server';
import { createRouteAuthClient, isAdmin } from '../../../../lib/adminAuth';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const email = body?.email;
  const password = body?.password;
  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
  }

  const supabase = createRouteAuthClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });

  if (error && error.status !== 400) {
    console.error('Admin login error:', error.message);
    const status = error.status === 429 ? 429 : 503;
    return NextResponse.json({ error: 'Login is unavailable. Please try again shortly.' }, { status });
  }

  if (error || !isAdmin(data.user)) {
    // Same answer for both cases, so it does not reveal which accounts exist.
    if (data.user) await supabase.auth.signOut({ scope: 'local' });
    return NextResponse.json({ error: 'Wrong email or password' }, { status: 401 });
  }

  return NextResponse.json({ admin: true });
}
