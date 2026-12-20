import SiteShell from 'src/sections/tv/site-shell';
import ServicesPage from 'src/sections/tv/services-page';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Үйлчилгээ — Тора Вару',
  description:
    'Стратеги, бизнес процесс, систем: гурван шат, нэг баг. Системийн оношилгооноос эхэлж болно.',
  alternates: {
    canonical: '/services',
    languages: { mn: '/services', en: '/en/services' },
  },
};

export default function ServicesRoute() {
  return (
    <SiteShell lang="mn">
      <ServicesPage lang="mn" />
    </SiteShell>
  );
}
