import SiteShell from 'src/sections/tv/site-shell';
import ServicesView from 'src/sections/tv/views/services-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Үйлчилгээ — Тора Вару',
  description:
    'Стратеги ба өөрчлөлт, систем ба цахимжуулалтын найман үйлчилгээ.',
};

export default function ServicesPage() {
  return (
    <SiteShell>
      <ServicesView />
    </SiteShell>
  );
}
