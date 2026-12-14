import BentoGridOne from "@/components/BentoGrids/BentoGrid1";
import BentoGridTwo from "@/components/BentoGrids/BentoGrid2";
import { ContactUs } from "@/components/ContactUs/ContactUs";
import FAQ from "@/components/FAQ/FAQ";
import FeatureCardDeck from "@/components/Features/FeatureCardDeck";
import Footer from "@/components/Footer/Footer";
import Hero from "@/components/Header/Hero";
import HospitalCarousel from "@/components/HospitalCarousel/HospitalCarousel";
import MobileAppSection from "@/components/MobApplicationSection/MobileApplication";
import { NavigationMenuNew } from "@/components/Navbar/Navbar";
import TrustedBy2 from "@/components/TrustedBy/TrustedBy2";
import VideoComponent from "@/components/YTSection/Videos";
import Nft from '@/components/NftCard/Nft';

export default function Home() {
  return (
    <div className="dark bg-slate-950 text-white">
      <NavigationMenuNew />
      <div className="relative z-20">
        <Hero />
      </div>
      <main className="relative z-10 overflow-hidden bg-gradient-to-b from-[#040916] via-slate-950 to-black text-white">
        <TrustedBy2 />
        <FeatureCardDeck />
        <BentoGridOne />
        <BentoGridTwo />
        <Nft />
        <VideoComponent />
        <HospitalCarousel />
        <MobileAppSection />
        <FAQ />
        <ContactUs />
        <Footer />
      </main>
    </div>
  )
}
