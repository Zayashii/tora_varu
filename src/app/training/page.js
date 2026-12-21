import SiteShell from 'src/sections/tv/site-shell';
import TrainingPage from 'src/sections/tv/training-page';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Сургалт «Программаас өмнө бизнес процесс» — шинэ харилцагчид 80% хямдралтай — Тора Вару',
  description:
    'Удирдлага болон дижитал шилжилтийн багт зориулсан 4 ба 8 цагийн сургалт, шинэ харилцагчид 80% хямдралтай. Оролцогчид өөрийн компанийн системийн оноо, гол 3 асуудал, төлөвлөгөөтэй гарна.',
  alternates: {
    canonical: '/training',
    languages: { mn: '/training', en: '/en/training' },
  },
};

export default function TrainingMnPage() {
  return (
    <SiteShell lang="mn">
      <TrainingPage lang="mn" />
    </SiteShell>
  );
}
