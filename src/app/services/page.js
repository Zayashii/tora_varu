import SiteShell from 'src/sections/tv/site-shell';
import ServicesView from 'src/sections/tv/views/services-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Үйлчилгээ — Тора Вару',
  description:
    'Стратеги ба өөрчлөлт, систем ба цахимжуулалтын найман үйлчилгээ.',
  alternates: {
    canonical: '/services',
    languages: { mn: '/services', en: '/en/services' },
  },
};

export default function ServicesPage() {
  return (
    <SiteShell lang="mn">
      <ServicesView />
    </SiteShell>
  );
}
