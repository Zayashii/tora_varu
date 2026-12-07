import SiteShell from 'src/sections/tv/site-shell';
import ApproachView from 'src/sections/tv/views/approach-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Арга зүй — Тора Вару',
  description:
    'Стратеги, бизнес модель, бизнес процесс, цахимжуулалт: стратегиас систем хүртэлх дөрвөн шат.',
};

export default function ApproachPage() {
  return (
    <SiteShell>
      <ApproachView />
    </SiteShell>
  );
}
