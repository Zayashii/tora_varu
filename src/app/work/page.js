import SiteShell from 'src/sections/tv/site-shell';
import WorkView from 'src/sections/tv/views/work-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Төслүүд — Тора Вару',
  description:
    'Хурган Зээл, MASU, E-Admin зэрэг өөрсдийн бүтээгдэхүүн болон Бичил Глобус, Ultimate ERP, Соно, Vivid Mongolia, Carely, Brothers Team төслүүдийн асуудал, шийдэл, үр дүн.',
  alternates: {
    canonical: '/work',
    languages: { mn: '/work', en: '/en/work' },
  },
};

export default function WorkPage() {
  return (
    <SiteShell lang="mn">
      <WorkView />
    </SiteShell>
  );
}
