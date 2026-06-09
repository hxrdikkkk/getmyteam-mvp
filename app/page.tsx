import BackgroundGrid from "@/components/BackgroundGrid";
import Navbar from "@/components/Navbar";
import ProblemSection from "@/components/ProblemSection";
import NeedPlayersNow from "@/components/NeedPlayersNow";
import FindPlayersPreview from "@/components/FindPlayersPreview";
import BookTurfPreview from "@/components/BookTurfPreview";
import TurfOwnersCTA from "@/components/TurfOwnersCTA";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Visual background elements */}
      <BackgroundGrid />

      {/* Global Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero />
        
        <div className="relative z-10">
          <NeedPlayersNow />
          <FindPlayersPreview />
          <BookTurfPreview />
          <TurfOwnersCTA />
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </>
  );
}
