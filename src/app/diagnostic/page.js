import SiteShell from 'src/sections/tv/site-shell';
import DiagnosticView from 'src/sections/tv/views/diagnostic-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Системийн оношилгоо — Тора Вару',
  description:
    'Одоо ашиглаж буй системүүдийг бизнесийн тохирц, өгөгдөл, интеграци, зардлаар үнэлж, тодорхой зөвлөмж гаргана.',
  alternates: {
    canonical: '/diagnostic',
    languages: { mn: '/diagnostic', en: '/en/diagnostic' },
  },
};

export default function DiagnosticPage() {
  return (
    <SiteShell lang="mn">
      <DiagnosticView />
    </SiteShell>
  );
}
