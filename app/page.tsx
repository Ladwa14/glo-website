
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TreatmentSection from "@/components/TreatmentSection";
import ConcernOutcomeSection from "@/components/ConcernOutcomeSection";
import Footer from "@/components/Footer";
import PressSection from "@/components/PressSection";
import FeaturedSection from "@/components/FeaturedSection";
import GloAgainSection from "@/components/GloAgainSection";
import ApproachSection from "@/components/ApproachSection";
import VideoGallerySection from "@/components/VideoGallerySection";

export default function Home() {
  return (
    <main className="min-h-screen">

      <Header />

      <Hero />

      <TreatmentSection />

      <ConcernOutcomeSection />

      <PressSection />

      <FeaturedSection />

      <GloAgainSection />

      <ApproachSection />

      <VideoGallerySection />

      <Footer />

    </main>
  );
}
