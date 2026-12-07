import SiteShell from 'src/sections/tv/site-shell';
import ApproachView from 'src/sections/tv/views/approach-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Арга зүй — Тора Вару',
  description:
    'Стратеги, бизнес модель, бизнес процесс, цахимжуулалт: стратегиас систем хүртэлх дөрвөн шат.',
  alternates: {
    canonical: '/approach',
    languages: { mn: '/approach', en: '/en/approach' },
  },
};

export default function ApproachPage() {
  return (
    <SiteShell lang="mn">
      <ApproachView />
    </SiteShell>
  );
}
