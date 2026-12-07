import SiteShell from 'src/sections/tv/site-shell';
import ContactView from 'src/sections/tv/views/contact-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Холбоо барих — Тора Вару',
  description:
    'Танилцах уулзалт товлох. Утас 9995 4236, 8003 7040.',
};

export default function ContactPage() {
  return (
    <SiteShell>
      <ContactView />
    </SiteShell>
  );
}
