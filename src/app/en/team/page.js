import SiteShell from 'src/sections/tv/site-shell';
import EnTeamView from 'src/sections/tv/views/en/team-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Team — Tora Varu',
  description:
    'Two core members and eight consultants across six areas of expertise.',
  alternates: {
    canonical: '/en/team',
    languages: { mn: '/team', en: '/en/team' },
  },
};

export default function TeamEnPage() {
  return (
    <SiteShell lang="en">
      <EnTeamView />
    </SiteShell>
  );
}
