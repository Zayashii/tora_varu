import SiteShell from 'src/sections/tv/site-shell';
import EnPricingView from 'src/sections/tv/views/en/pricing-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Pricing — Tora Varu',
  description:
    'Transparent person-hour pricing at two rates: 80,000₮ and 155,000₮.',
  alternates: {
    canonical: '/en/pricing',
    languages: { mn: '/pricing', en: '/en/pricing' },
  },
};

export default function PricingEnPage() {
  return (
    <SiteShell lang="en">
      <EnPricingView />
    </SiteShell>
  );
}
