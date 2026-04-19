import HeroSection from '../components/HeroSection';
import OverviewSection from '../components/OverviewSection';
import FeaturesSection from '../components/FeaturesSection';
import DashboardSection from '../components/DashboardSection';
import PricingSection from '../components/PricingSection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <OverviewSection />
      <FeaturesSection />
      <DashboardSection />
      <PricingSection />
    </main>
  );
}
