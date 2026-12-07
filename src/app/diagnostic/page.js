import SiteShell from 'src/sections/tv/site-shell';
import DiagnosticView from 'src/sections/tv/views/diagnostic-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Системийн оношилгоо — Тора Вару',
  description:
    'Одоо ашиглаж буй системүүдийг бизнесийн тохирц, өгөгдөл, интеграци, зардлаар үнэлж, тодорхой зөвлөмж гаргана.',
};

export default function DiagnosticPage() {
  return (
    <SiteShell>
      <DiagnosticView />
    </SiteShell>
  );
}
