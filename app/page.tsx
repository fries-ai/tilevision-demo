import HeroSection from "../components/HeroSection";
import HowItWorksSection from "../components/HowItWorksSection";
import TileDemo from "../components/TileDemo";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <HowItWorksSection />
      <TileDemo />
      <BeforeAfterSlider />
      <Footer />
    </main>
  );
}
