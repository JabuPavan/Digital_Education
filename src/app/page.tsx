import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import VisualLearning from "@/components/landing/VisualLearning";
import ShowcaseSection from "@/components/landing/ShowcaseSection";
import BenefitsSection from "@/components/landing/BenefitsSection";
import TeacherStudioPreview from "@/components/landing/TeacherStudioPreview";
import AnalyticsPreview from "@/components/landing/AnalyticsPreview";
import PricingSection from "@/components/landing/PricingSection";
import Testimonials from "@/components/landing/Testimonials";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";
import SplashScreen from "@/components/landing/SplashScreen";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <SplashScreen />
      <Navbar />
      <Hero />
      <Features />
      <VisualLearning />
      <ShowcaseSection />
      <BenefitsSection />
      <TeacherStudioPreview />
      <AnalyticsPreview />
      <PricingSection />
      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  );
}

