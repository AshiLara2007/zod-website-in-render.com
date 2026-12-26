import { NextResponse } from 'next/server';
import { createRouteAuthClient } from '../../../../lib/adminAuth';

export async function POST() {
  await createRouteAuthClient().auth.signOut({ scope: 'local' });
  return NextResponse.json({ admin: false });
}
