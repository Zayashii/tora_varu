import SiteShell from 'src/sections/tv/site-shell';
import WorkView from 'src/sections/tv/views/work-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Төслүүд — Тора Вару',
  description:
    'Санхүү, үйлдвэрлэл, худалдаа, спортын салбарт хэрэгжүүлсэн стратеги, процесс, системийн төслүүд.',
};

export default function WorkPage() {
  return (
    <SiteShell>
      <WorkView />
    </SiteShell>
  );
}
