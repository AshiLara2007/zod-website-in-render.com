import { SiteShell } from '../../components/site/SiteShell';
import { getServerLanguage } from '../../lib/serverLanguage';
import '../../components/site/site.css';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell initialLang={getServerLanguage()}>{children}</SiteShell>;
}
