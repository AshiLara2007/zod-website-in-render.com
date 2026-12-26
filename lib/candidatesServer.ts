import { unstable_cache } from 'next/cache';
import type { Candidate } from './candidates';
import { supabaseAdmin } from './supabaseClient';

// Only these columns leave the server. Date of birth and storage links stay private.
const COLUMNS =
  'id, ref, name, age, job, country, religion, maritalStatus, experience, salary, workerType, pic, cv, is_available';

function cvKind(url: string | null): Candidate['cvKind'] {
  if (!url || !/^https?:\/\//.test(url)) return null;
  return /\.pdf($|\?)/i.test(url) ? 'pdf' : 'image';
}

function toCandidate(row: any): Candidate {
  return {
    id: row.id,
    ref: row.ref ?? '',
    name: (row.name ?? '').trim(),
    age: row.age || null,
    job: row.job ?? '',
    country: row.country ?? '',
    religion: row.religion ?? '',
    maritalStatus: row.maritalStatus ?? '',
    experience: row.experience ?? '',
    salary: Number(row.salary) || 0,
    returned: row.workerType === 'Returned Housemaids',
    photo: row.pic && !row.pic.includes('placehold.co') ? row.pic : null,
    cvKind: cvKind(row.cv),
  };
}

/** Everyone who is available, newest first. Changes show up within a minute. */
export const getCandidates = unstable_cache(
  async (): Promise<Candidate[]> => {
    const { data, error } = await supabaseAdmin
      .from('talents')
      .select(COLUMNS)
      .order('created_at', { ascending: false });
    if (error) throw new Error(`Could not load candidates: ${error.message}`);
    return data.filter((row: any) => row.is_available !== false).map(toCandidate);
  },
  ['public-candidates'],
  { revalidate: 60, tags: ['candidates'] }
);
