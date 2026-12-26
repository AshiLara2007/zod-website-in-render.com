import { CandidatesPage } from '../../../components/site/CandidatesPage';
import { getCandidates } from '../../../lib/candidatesServer';

export default async function Page() {
  return <CandidatesPage candidates={await getCandidates()} />;
}
