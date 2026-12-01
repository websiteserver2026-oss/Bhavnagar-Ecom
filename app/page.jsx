import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import DiamondShapeBar from "@/components/home/DiamondShapeBar";
import ShopCarousel from "@/components/home/ShopCarousel";
import WhyLabGrown from "@/components/home/WhyLabGrown";
import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/layout/Footer";
import { supabaseAdmin } from "@/lib/supabase";
import { CATEGORIES, SETTING_STYLES } from "@/lib/constants";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const US_HOME_CATEGORIES = CATEGORIES.filter((c) =>
  ["rings", "necklaces", "earrings", "bracelets", "pendants", "sets"].includes(c.slug)
);

export default async function HomePage() {
  const { data: activeProducts } = await supabaseAdmin
    .from("products")
    .select("name, slug, images, is_featured, setting_style, colour_variants")
    .eq("is_active", true);

  const activeStyleNames = new Set(
    activeProducts?.map((p) => p.setting_style).filter(Boolean) || []
  );

  // Show active styles from inventory, or showcase top US setting styles when catalog is growing
  const matchedStyles = SETTING_STYLES.filter(
    (style) => activeStyleNames.has(style.name) || activeStyleNames.has(style.slug)
  );
  const displayStyles =
    matchedStyles.length >= 4
      ? matchedStyles
      : SETTING_STYLES.filter((s) =>
          ["4-prong", "halo", "hidden-halo", "bezel", "cathedral", "knife-edge"].includes(s.slug)
        );

  return (
    <div className="min-h-svh flex flex-col bg-[#FDFCFB]">
      <Navbar />
      <main className="flex-grow">
        {/* 1. High-Contrast Velvet Espresso Editorial Hero */}
        <Hero />

        {/* 2. "Big 4" US High-Trust Strip */}
        <TrustBar />

        {/* 3. Bestsellers & Fine Gifts (with interactive metal swatches) */}
        <FeaturedProducts />

        {/* 4. Always-Visible Shop by Diamond Shape */}
        <DiamondShapeBar />

        {/* 5A. Shop by Category */}
        <ShopCarousel
          title="Shop by Category"
          subtitle="Explore Fine Jewelry"
          items={US_HOME_CATEGORIES}
          filterKey="category"
        />

        {/* 5B. Shop by Setting Style */}
        <ShopCarousel
          title="Shop by Setting Style"
          subtitle="Find Your Perfect Setting"
          items={displayStyles}
          filterKey="setting_style"
        />

        {/* 6. "Why Lab-Grown?" Value & Sustainability Comparison */}
        <WhyLabGrown />

        {/* 7. Verified US Customer Reviews */}
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
