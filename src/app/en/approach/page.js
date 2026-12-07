import SiteShell from 'src/sections/tv/site-shell';
import EnApproachView from 'src/sections/tv/views/en/approach-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Approach — Tora Varu',
  description:
    'Strategy, business model, business processes, digitalisation: four stages from strategy to systems.',
  alternates: {
    canonical: '/en/approach',
    languages: { mn: '/approach', en: '/en/approach' },
  },
};

export default function ApproachEnPage() {
  return (
    <SiteShell lang="en">
      <EnApproachView />
    </SiteShell>
  );
}
