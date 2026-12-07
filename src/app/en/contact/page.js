import SiteShell from 'src/sections/tv/site-shell';
import EnContactView from 'src/sections/tv/views/en/contact-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Contact — Tora Varu',
  description:
    'Book an introductory meeting. Phone +976 9995 4236, +976 8003 7040.',
  alternates: {
    canonical: '/en/contact',
    languages: { mn: '/contact', en: '/en/contact' },
  },
};

export default function ContactEnPage() {
  return (
    <SiteShell lang="en">
      <EnContactView />
    </SiteShell>
  );
}
