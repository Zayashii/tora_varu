import SiteShell from 'src/sections/tv/site-shell';
import PricingView from 'src/sections/tv/views/pricing-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Үнэ — Тора Вару',
  description:
    'Хүн цагаар, хоёр түвшинтэй ил тод үнэ: 80,000₮ ба 155,000₮.',
};

export default function PricingPage() {
  return (
    <SiteShell>
      <PricingView />
    </SiteShell>
  );
}
