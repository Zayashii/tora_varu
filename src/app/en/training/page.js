import SiteShell from 'src/sections/tv/site-shell';
import TrainingPage from 'src/sections/tv/training-page';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Training “Business process before software” — 80% off for new clients — Tora Varu',
  description:
    'A 4- or 8-hour training (80% off for new clients) for leadership and digital transformation teams. Participants leave with their company’s system score, top 3 problems and a plan.',
  alternates: {
    canonical: '/en/training',
    languages: { mn: '/training', en: '/en/training' },
  },
};

export default function TrainingEnPage() {
  return (
    <SiteShell lang="en">
      <TrainingPage lang="en" />
    </SiteShell>
  );
}
