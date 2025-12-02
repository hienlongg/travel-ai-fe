import NavBar from "../components/LandingPage/NaviBar";
import { Hero } from "../components/LandingPage/Hero";
import { HowItWorks } from "../components/LandingPage/HowItWorks";
import { TailoredRecommendations } from "../components/LandingPage/TailoredRecommendations";
import { PopularItineraries } from "../components/LandingPage/PopularItineraries";
import { SocialSection } from "../components/LandingPage/SocialSection";
import { Footer } from "../components/LandingPage/Footer";

interface LandingPageProps {
  onStartChat: () => void;
}

export default function LandingPage({ onStartChat }: LandingPageProps) {
  return (
    <>
      <NavBar />
      <Hero onStartChat={onStartChat} />
      <HowItWorks />
      <TailoredRecommendations />
      <PopularItineraries />
      <SocialSection />
      <Footer />
    </>
  );
}
