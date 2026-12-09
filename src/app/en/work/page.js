import SiteShell from 'src/sections/tv/site-shell';
import EnWorkView from 'src/sections/tv/views/en/work-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Projects — Tora Varu',
  description:
    'Our own products such as Khurgan Zeel, MASU and E-Admin, and client projects for Bichil Globus, Ultimate ERP, Sono, Vivid Mongolia, Carely and Brothers Team: challenges, solutions and results.',
  alternates: {
    canonical: '/en/work',
    languages: { mn: '/work', en: '/en/work' },
  },
};

export default function WorkEnPage() {
  return (
    <SiteShell lang="en">
      <EnWorkView />
    </SiteShell>
  );
}
