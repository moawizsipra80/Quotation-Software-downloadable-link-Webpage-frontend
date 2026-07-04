import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import ServicesSection from "@/components/home/ServicesSection";
import ProductsSection from "@/components/home/ProductsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <main className="min-h-screen text-foreground">
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <ProductsSection />
      <TestimonialsSection />
      <CTASection />
    </main>
  );
}
