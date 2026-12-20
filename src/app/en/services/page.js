import SiteShell from 'src/sections/tv/site-shell';
import ServicesPage from 'src/sections/tv/services-page';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Services — Tora Varu',
  description:
    'Strategy, business process, systems: three stages, one team. Start with a system diagnostic.',
  alternates: {
    canonical: '/en/services',
    languages: { mn: '/services', en: '/en/services' },
  },
};

export default function ServicesEnPage() {
  return (
    <SiteShell lang="en">
      <ServicesPage lang="en" />
    </SiteShell>
  );
}
