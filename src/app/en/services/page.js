import SiteShell from 'src/sections/tv/site-shell';
import EnServicesView from 'src/sections/tv/views/en/services-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Services — Tora Varu',
  description:
    'Eight services in strategy and change, and systems and digitalisation.',
  alternates: {
    canonical: '/en/services',
    languages: { mn: '/services', en: '/en/services' },
  },
};

export default function ServicesEnPage() {
  return (
    <SiteShell lang="en">
      <EnServicesView />
    </SiteShell>
  );
}
