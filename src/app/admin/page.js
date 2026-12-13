import AdminApp from 'src/sections/tv/admin/admin-app';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Админ — Тора Вару',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminApp />;
}
