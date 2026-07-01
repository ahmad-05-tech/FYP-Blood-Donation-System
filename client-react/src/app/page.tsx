import HomeSwiper from "@/features/home/HomeSwiper";
import FeatureCards from "@/features/home/FeatureCards";
import ServiceHighlights from "@/features/home/ServiceHighlights";
import BloodAwareness from "@/features/home/BloodAwareness";
import TeamSection from "@/features/home/TeamSection";
import WhyChooseUs from "@/features/home/WhyChooseUs";
import Testimonials from "@/features/home/Testimonials";
import JoinMissionCTA from "@/features/home/JoinMissionCTA";
import HeroHighlight from "@/features/home/HeroHighlight";
import CampaignSpotlight from "@/features/home/CampaignSpotlight";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent overflow-hidden">
      <HomeSwiper />
      <HeroHighlight />
      <BloodAwareness />
      <ServiceHighlights />
      <CampaignSpotlight />
      <WhyChooseUs />
      <FeatureCards />
      <Testimonials />
      <TeamSection />
      <JoinMissionCTA />
    </main>
  );
}
