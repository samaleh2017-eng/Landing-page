import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { FeaturesEngine } from "@/components/sections/FeaturesEngine";
import { FeaturesCards } from "@/components/sections/FeaturesCards";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { Footer } from "@/components/layout/Footer";

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Hero />
      <Philosophy />
      <FeaturesEngine />
      <FeaturesCards />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <Footer />
    </div>
  );
}

export default App;
