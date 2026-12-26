import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProfilePage } from '../../../../components/site/ProfilePage';
import { getCandidates } from '../../../../lib/candidatesServer';

interface Props {
  params: { id: string };
}

const findCandidate = async (id: string) => (await getCandidates()).find((c) => String(c.id) === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const candidate = await findCandidate(params.id);
  return candidate ? { title: `${candidate.name} | ZOD Manpower` } : {};
}

export default async function Page({ params }: Props) {
  const candidate = await findCandidate(params.id);
  if (!candidate) notFound();
  return <ProfilePage candidate={candidate} />;
}
