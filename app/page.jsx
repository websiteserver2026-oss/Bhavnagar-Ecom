import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BespokeLookbook from "@/components/home/BespokeLookbook";
import CategoryEditorialShowcase from "@/components/home/CategoryEditorialShowcase";
import DiamondShapeBar from "@/components/home/DiamondShapeBar";
import SettingStyleShowcase from "@/components/home/SettingStyleShowcase";
import WhyLabGrown from "@/components/home/WhyLabGrown";
import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/layout/Footer";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function HomePage() {
  return (
    <div className="min-h-svh flex flex-col bg-[#FDFCFB]">
      <Navbar />
      <main className="flex-grow">
        {/* 1. Editorial Hero (Untouched per user guidance) */}
        <Hero />

        {/* 2. Atelier Emerald Provenance Strip */}
        <TrustBar />

        {/* 3. Signature Collection with Interactive Metal Swatches & Category Filters */}
        <FeaturedProducts />

        {/* 4. Atelier Noir High-Contrast Bespoke & Bridal Lookbook */}
        <BespokeLookbook />

        {/* 5. Travertine Editorial Category Gallery */}
        <CategoryEditorialShowcase />

        {/* 6. Sculpted Diamond Shapes */}
        <DiamondShapeBar />

        {/* 7. Architectural Setting Styles */}
        <SettingStyleShowcase />

        {/* 8. Atelier Emerald "Why Lab-Grown?" & Certification Proof */}
        <WhyLabGrown />

        {/* 9. Verified US Collector Stories & Concierge Gateway */}
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
