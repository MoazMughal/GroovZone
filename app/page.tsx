import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Product3D from "./components/Product3D";
import HowItWorks from "./components/HowItWorks";
import SportsUsage from "./components/SportsUsage";
import VideoSection from "./components/VideoSection";
import Testimonials from "./components/Testimonials";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-white text-slate-900">
      <Navbar />
      <Hero />
      <Features />
      <Product3D />
      <HowItWorks />
      <SportsUsage />
      <VideoSection />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  );
}
