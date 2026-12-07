import SiteShell from 'src/sections/tv/site-shell';
import PricingView from 'src/sections/tv/views/pricing-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Үнэ — Тора Вару',
  description:
    'Хүн цагаар, хоёр түвшинтэй ил тод үнэ: 80,000₮ ба 155,000₮.',
  alternates: {
    canonical: '/pricing',
    languages: { mn: '/pricing', en: '/en/pricing' },
  },
};

export default function PricingPage() {
  return (
    <SiteShell lang="mn">
      <PricingView />
    </SiteShell>
  );
}
