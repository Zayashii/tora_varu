import SiteShell from 'src/sections/tv/site-shell';
import EnWorkView from 'src/sections/tv/views/en/work-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Projects — Tora Varu',
  description:
    'Strategy, process and systems projects in finance, manufacturing, trade and sports.',
  alternates: {
    canonical: '/en/work',
    languages: { mn: '/work', en: '/en/work' },
  },
};

export default function WorkEnPage() {
  return (
    <SiteShell lang="en">
      <EnWorkView />
    </SiteShell>
  );
}
