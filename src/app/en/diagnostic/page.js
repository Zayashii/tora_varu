import SiteShell from 'src/sections/tv/site-shell';
import EnDiagnosticView from 'src/sections/tv/views/en/diagnostic-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'System diagnostic — Tora Varu',
  description:
    'An independent assessment of your current systems for business fit, data, integration and cost, with clear recommendations.',
  alternates: {
    canonical: '/en/diagnostic',
    languages: { mn: '/diagnostic', en: '/en/diagnostic' },
  },
};

export default function DiagnosticEnPage() {
  return (
    <SiteShell lang="en">
      <EnDiagnosticView />
    </SiteShell>
  );
}
