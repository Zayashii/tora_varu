import SiteShell from 'src/sections/tv/site-shell';
import TeamView from 'src/sections/tv/views/team-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Баг — Тора Вару',
  description:
    'Хоёр үндсэн гишүүн, зургаан чиглэлийн найман зөвлөх.',
  alternates: {
    canonical: '/team',
    languages: { mn: '/team', en: '/en/team' },
  },
};

export default function TeamPage() {
  return (
    <SiteShell lang="mn">
      <TeamView />
    </SiteShell>
  );
}
