import SiteShell from 'src/sections/tv/site-shell';
import HomeView from 'src/sections/tv/views/home-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Тора Вару — стратегиас систем хүртэл',
  description:
    'Бизнесийн стратеги, менежмент, дижитал шилжилтийн зөвлөх баг. Стратегийг бизнес модель, процесс болгон задалж, цахимжуулж автоматжуулах хүртэл хамт хэрэгжүүлнэ.',
  alternates: {
    canonical: '/',
    languages: { mn: '/', en: '/en' },
  },
};

export default function HomePage() {
  return (
    <SiteShell lang="mn">
      <HomeView />
    </SiteShell>
  );
}
