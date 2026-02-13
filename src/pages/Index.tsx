import FloatingParticles from "@/components/FloatingParticles";
import HeroSection from "@/components/HeroSection";
import TimelineSection from "@/components/TimelineSection";
import MemoryGallery from "@/components/MemoryGallery";
import SecretMessage from "@/components/SecretMessage";
import ProposalSection from "@/components/ProposalSection";
import FinalSection from "@/components/FinalSection";
import EasterEgg from "@/components/EasterEgg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <FloatingParticles />
      <EasterEgg />
      <HeroSection />
      <TimelineSection />
      <MemoryGallery />
      <SecretMessage />
      <ProposalSection />
      <FinalSection />
    </div>
  );
};

export default Index;
