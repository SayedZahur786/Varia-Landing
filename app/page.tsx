import Navbar from "@/components/layout/navbar";
import HeroSection from "@/components/layout/herosection";
import HowItWorks from "@/components/layout/howitworks";
import JoinInWaitingList from "@/components/layout/joininwaitinglist";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="h-screen w-screen">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <JoinInWaitingList />
      <Footer />
    </div>
  );
}
