import { HomePage } from '../../components/site/HomePage';
import { countBy } from '../../lib/candidates';
import { getCandidates } from '../../lib/candidatesServer';

const NEWEST = 8;

export default async function Page() {
  const candidates = await getCandidates();
  return (
    <HomePage
      newest={candidates.slice(0, NEWEST)}
      jobs={countBy(candidates, 'job')}
      countries={countBy(candidates, 'country')}
      returned={candidates.filter((c) => c.returned).length}
    />
  );
}
