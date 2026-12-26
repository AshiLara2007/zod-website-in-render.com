import { NextResponse } from 'next/server';
import { createRouteAuthClient, isAdmin } from '../../../../lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { data } = await createRouteAuthClient().auth.getUser();
  return NextResponse.json(
    { admin: isAdmin(data.user) },
    { headers: { 'Cache-Control': 'private, no-store' } }
  );
}
