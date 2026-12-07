import SiteShell from 'src/sections/tv/site-shell';
import EnHomeView from 'src/sections/tv/views/en/home-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Tora Varu — from strategy to systems',
  description:
    'A business strategy, management and digital transformation consultancy in Ulaanbaatar. We turn strategy into business models and processes, then digitalise and automate them.',
  alternates: {
    canonical: '/en',
    languages: { mn: '/', en: '/en' },
  },
};

export default function HomeEnPage() {
  return (
    <SiteShell lang="en">
      <EnHomeView />
    </SiteShell>
  );
}
