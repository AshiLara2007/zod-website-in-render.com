import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../lib/supabaseClient';

export const dynamic = 'force-dynamic';

const EXTENSIONS: Record<string, string> = {
  'application/pdf': 'pdf',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

const notFound = () => NextResponse.json({ error: 'CV not found' }, { status: 404 });

/**
 * Shows one candidate's CV, or downloads it with ?download=1. The file address
 * always comes from our own table and must be in our own storage, so this route
 * cannot be used to fetch anything else.
 */
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  if (!/^\d{1,9}$/.test(params.id)) return notFound();

  const { data: row } = await supabaseAdmin
    .from('talents')
    .select('name, ref, cv, is_available')
    .eq('id', Number(params.id))
    .maybeSingle();
  if (!row?.cv || row.is_available === false) return notFound();

  const storage = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/`;
  let address: string;
  try {
    address = new URL(row.cv).href;
  } catch {
    return notFound();
  }
  if (!address.startsWith(storage)) return notFound();

  const file = await fetch(address, { cache: 'no-store', redirect: 'error' }).catch(() => null);
  const type = file?.headers.get('content-type')?.split(';')[0].trim().toLowerCase() ?? '';
  const extension = EXTENSIONS[type];
  if (!file?.ok || !file.body || !extension) return notFound();

  const download = req.nextUrl.searchParams.get('download') === '1';
  const name = `ZOD CV ${row.name ?? ''} ${row.ref ?? ''}`.replace(/[^a-zA-Z0-9-]+/g, '-').replace(/-+$/, '');
  return new NextResponse(file.body, {
    headers: {
      'Content-Type': type,
      'Content-Disposition': `${download ? 'attachment' : 'inline'}; filename="${name}.${extension}"`,
      'Cache-Control': 'public, max-age=300, s-maxage=300',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
