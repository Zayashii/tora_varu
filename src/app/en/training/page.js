import SiteShell from 'src/sections/tv/site-shell';
import TrainingPage from 'src/sections/tv/training-page';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Free training “Business process before software” — Tora Varu',
  description:
    'A free 4- or 8-hour training for leadership and digital transformation teams. Participants leave with their company’s system score, top 3 problems and a plan.',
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
