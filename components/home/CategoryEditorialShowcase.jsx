"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Ruler, ShieldCheck } from "lucide-react";
import ProductCard from "@/components/shop/ProductCard";
import { supabase, mapSupabaseProduct } from "@/lib/supabase";
import { calculateProductPrice, formatUSD } from "@/lib/priceUtils";

const SUPABASE_IMG_BASE =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images";

const CATEGORY_TABS = [
  {
    index: "01",
    slug: "rings",
    matchCategories: ["rings"],
    name: "Engagement & Rings",
    shortLabel: "Rings",
    eyebrow: "US Sizes 3–10 • Solid 14K / 18K & Platinum",
    tagline:
      "Signature cathedral ovals, luminous hidden halos, and continuous micro-pavé eternity bands crafted to order.",
    highlights: ["IGI & GIA Certified", "Half Sizes Available", "Complimentary Sizing Kit"],
    editorialImage: `${SUPABASE_IMG_BASE}/editorial/cert-folio-ring.jpg`,
    editorialAlt: "Cathedral oval lab-grown diamond engagement ring in luxury presentation",
    companionCard: {
      eyebrow: "Sizing & Fit",
      title: "Find Your Exact US Ring Size",
      body: "Verify millimeter inside diameters or explore custom ring design with our US concierge.",
      ctaLabel: "Open Size Guide",
      ctaHref: "/size-guide",
      secondaryLabel: "Design Custom Ring",
      secondaryHref: "/custom-order",
      image: `${SUPABASE_IMG_BASE}/editorial/craft-setting-macro.jpg`,
    },
  },
  {
    index: "02",
    slug: "earrings",
    matchCategories: ["earrings"],
    name: "Diamond Earrings",
    shortLabel: "Earrings",
    eyebrow: "DEF Color • VS+ Matched Diamond Pairs",
    tagline:
      "Classic four-prong solitaire studs and fluid pear-drop huggies engineered for featherlight all-day wear.",
    highlights: ["Matched Center Pairs", "Screw & Locking Backs", "Recycled 14K Gold"],
    editorialImage: `${SUPABASE_IMG_BASE}/editorial/why-everyday-luxury.jpg`,
    editorialAlt: "Everyday luxury lab-grown diamond earrings worn in natural light",
    companionCard: {
      eyebrow: "Matched Clarity",
      title: "Precision-Graded Matched Pairs",
      body: "Every diamond earring pair is matched for symmetry, cut proportion, and optical brilliance.",
      ctaLabel: "Verify Certification",
      ctaHref: "/certificate",
      secondaryLabel: "Explore 4Cs Guide",
      secondaryHref: "/learn",
      image: `${SUPABASE_IMG_BASE}/editorial/why-diamond-macro.jpg`,
    },
  },
  {
    index: "03",
    slug: "necklaces",
    matchCategories: ["necklaces"],
    name: "Necklaces & Chains",
    shortLabel: "Necklaces",
    eyebrow: "Adjustable 16\"–18\" Lengths • 14K Gold",
    tagline:
      "Sculpted bezel-set floating solitaires on fine cable chains crafted for clean collarbone layering.",
    highlights: ["Custom Chain Drops", "Low-Profile Bezel", "Seamless Clasp"],
    editorialImage: `${SUPABASE_IMG_BASE}/editorial/about-us-editorial-wear.jpg`,
    editorialAlt: "Fine layered lab-grown diamond necklace styled on collarbone",
    companionCard: {
      eyebrow: "Layering Proportions",
      title: "Interactive Chain Drop Guide",
      body: "Compare 16\", 18\", and 20\" collarbone placements before choosing your daily solitaire necklace.",
      ctaLabel: "Compare Chain Lengths",
      ctaHref: "/size-guide",
      secondaryLabel: "Shop Necklaces",
      secondaryHref: "/shop?category=necklaces",
      image: `${SUPABASE_IMG_BASE}/sample-catalog/p07-pendant-1.jpg`,
    },
  },
  {
    index: "04",
    slug: "bracelets",
    matchCategories: ["bracelets", "bangles"],
    name: "Bracelets & Bangles",
    shortLabel: "Bracelets",
    eyebrow: "Double Safety Clasp • Fluid Wrist Drape",
    tagline:
      "Articulated four-prong diamond tennis bracelets and hinged oval pavé bangles built to move smoothly without flipping.",
    highlights: ["Continuous Brilliance", "Double Box Safety Lock", "14K & 18K Solid Gold"],
    editorialImage: `${SUPABASE_IMG_BASE}/sample-catalog/p08-bracelet-1.jpg`,
    editorialAlt: "Four-prong lab-grown diamond tennis bracelet in solid 14K gold",
    companionCard: {
      eyebrow: "Artisan Finish",
      title: "Engineered Against Flipping",
      body: "Micro-articulated basket links keep each lab-grown diamond upright along the curve of your wrist.",
      ctaLabel: "Explore Our Craft",
      ctaHref: "/our-craft",
      secondaryLabel: "Jewelry Care Guide",
      secondaryHref: "/care",
      image: `${SUPABASE_IMG_BASE}/editorial/craft-finished-artistry.jpg`,
    },
  },
  {
    index: "05",
    slug: "pendants",
    matchCategories: ["pendants"],
    name: "Solitaire Pendants",
    shortLabel: "Pendants",
    eyebrow: "Step-Cut & Trio Silhouettes • IGI Graded",
    tagline:
      "Architectural emerald-cut and three-stone diamond pendants framed in minimalist solid gold baskets.",
    highlights: ["Optical Hall-of-Mirrors", "Mirror-Polished Bails", "Ready to Gift"],
    editorialImage: `${SUPABASE_IMG_BASE}/sample-catalog/p07-pendant-1.jpg`,
    editorialAlt: "Three-stone emerald-cut lab-grown diamond pendant necklace",
    companionCard: {
      eyebrow: "Bespoke Requests",
      title: "Customize Carat or Chain Drop",
      body: "Looking for a specific step-cut carat size or custom 18K yellow gold bail? Work directly with our atelier.",
      ctaLabel: "Request Custom Order",
      ctaHref: "/custom-order",
      secondaryLabel: "Explore 4Cs Guide",
      secondaryHref: "/learn",
      image: `${SUPABASE_IMG_BASE}/editorial/learn-diamond-anatomy.jpg`,
    },
  },
  {
    index: "06",
    slug: "sets",
    matchCategories: ["sets"],
    name: "Bridal & Wedding Sets",
    shortLabel: "Bridal Sets",
    eyebrow: "Engineered for Flush Band Alignment",
    tagline:
      "Curated engagement rings paired seamlessly with contoured micro-pavé bands for effortless daily stacking.",
    highlights: ["Flush Sit Alignment", "Complimentary Engraving", "Insured US FedEx®"],
    editorialImage: `${SUPABASE_IMG_BASE}/sample-catalog/p10-bridal-1.jpg`,
    editorialAlt: "Cathedral engagement ring paired flush with micro-pavé wedding band",
    companionCard: {
      eyebrow: "Bridal Concierge",
      title: "Pair Your Engagement & Wedding Bands",
      body: "Ensure your center gallery clears a micro-pavé band flush with zero gap, crafted simultaneously.",
      ctaLabel: "Start Bespoke Bridal",
      ctaHref: "/custom-order",
      secondaryLabel: "Contact Concierge",
      secondaryHref: "/contact",
      image: `${SUPABASE_IMG_BASE}/sample-catalog/p10-bridal-2.jpg`,
    },
  },
];

function SkeletonProductCard() {
  return (
    <div className="bg-[#FDFCFB] border border-[#E5DCD2] flex flex-col overflow-hidden h-full">
      <div className="aspect-[5/4] w-full bg-[#E5DCD2]/60 animate-pulse" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-20 bg-[#E5DCD2]/60 animate-pulse" />
        <div className="h-5 w-4/5 bg-[#E5DCD2]/60 animate-pulse" />
        <div className="h-4 w-24 bg-[#E5DCD2]/60 animate-pulse mt-4" />
      </div>
    </div>
  );
}

export default function CategoryEditorialShowcase() {
  const [activeSlug, setActiveSlug] = useState("rings");
  const [products, setProducts] = useState([]);
  const [rate999, setRate999] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchCatalogForTabs() {
      try {
        const productsQuery = supabase
          .from("products")
          .select("*")
          .eq("is_active", true)
          .order("is_featured", { ascending: false })
          .order("created_at", { ascending: false });

        const rateQuery = supabase
          .from("gold_rates")
          .select("rate_999")
          .eq("id", 1)
          .maybeSingle();

        const [productsRes, rateRes] = await Promise.all([productsQuery, rateQuery]);
        if (!isMounted) return;

        if (!rateRes.error && rateRes.data) {
          setRate999(rateRes.data.rate_999);
        }
        if (!productsRes.error && productsRes.data) {
          setProducts(productsRes.data.map(mapSupabaseProduct));
        }
      } catch (err) {
        console.error("Failed to fetch category showcase products:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    fetchCatalogForTabs();
    return () => {
      isMounted = false;
    };
  }, []);

  const tabStats = useMemo(() => {
    const map = {};
    CATEGORY_TABS.forEach((tab) => {
      const matched = products.filter((p) =>
        tab.matchCategories.includes(String(p.category || "").toLowerCase().trim())
      );
      const prices = matched
        .map((p) => calculateProductPrice(p, rate999).priceVal)
        .filter((val) => val > 0);
      map[tab.slug] = {
        items: matched,
        count: matched.length,
        minPrice: prices.length > 0 ? Math.min(...prices) : null,
      };
    });
    return map;
  }, [products, rate999]);

  const activeTab = useMemo(
    () => CATEGORY_TABS.find((t) => t.slug === activeSlug) || CATEGORY_TABS[0],
    [activeSlug]
  );

  const activeData = tabStats[activeTab.slug] || { items: [], count: 0, minPrice: null };
  const displayedItems = activeData.items.slice(0, 3);
  const hasSingleItem = !isLoading && displayedItems.length === 1;

  return (
    <section
      aria-labelledby="shop-by-category-heading"
      className="w-full bg-[#EFE8DF] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#DFD3C3] select-none"
    >
      <div className="w-full">
        {/* Asymmetric Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD3C3]">
          <div>
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#182C25] mb-3">
              <span className="w-5 h-[1px] bg-[#9A744D]" aria-hidden="true" />
              Interactive Category Stage
            </span>
            <h2
              id="shop-by-category-heading"
              className="font-cormorant font-normal text-[36px] sm:text-[44px] lg:text-[48px] text-[#161210] tracking-tight leading-tight"
            >
              Shop by <span className="italic text-[#7A5B47]">Category</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <p className="font-inter font-light text-[13.5px] text-[#5C4E47] max-w-md">
              Select a fine jewelry category to preview signature silhouettes and live solid-gold options directly below.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.8px] font-medium text-[#161210] hover:text-[#182C25] border-b border-[#161210] pb-1 whitespace-nowrap transition-colors"
            >
              View Full Catalog <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Cinema Category Tab Strip */}
        <div
          role="tablist"
          aria-label="Jewelry categories"
          className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-6"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = tab.slug === activeTab.slug;
            const count = tabStats[tab.slug]?.count || 0;
            return (
              <button
                key={tab.slug}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveSlug(tab.slug)}
                className={`group shrink-0 inline-flex items-center gap-2.5 px-4 sm:px-5 py-3 border font-inter text-[11px] sm:text-[11.5px] uppercase tracking-[1.5px] transition-all duration-300 ${
                  isActive
                    ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25] shadow-[0_8px_20px_rgba(24,44,37,0.16)]"
                    : "bg-[#FDFCFB] text-[#3A2D27] border-[#DFD3C3] hover:border-[#182C25] hover:text-[#182C25]"
                }`}
              >
                <span
                  className={`font-cormorant text-[15px] font-semibold leading-none ${
                    isActive ? "text-[#D6B48F]" : "text-[#9A744D]"
                  }`}
                >
                  {tab.index}
                </span>
                <span className="font-medium">{tab.name}</span>
                {!isLoading && count > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-sm ${
                      isActive
                        ? "bg-[#11211B] text-[#D6B48F]"
                        : "bg-[#EFE8DF] text-[#5C4E47]"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Cinema Split Stage: Left Campaign Panel (5 cols) + Right Live Shoppable Shelf (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-stretch">
          {/* Left Atmospheric Editorial Panel */}
          <div className="lg:col-span-5 relative min-h-[340px] sm:min-h-[380px] lg:min-h-[420px] bg-[#161210] border border-[#C9A47B]/40 overflow-hidden flex flex-col justify-between p-5 sm:p-6 shadow-[0_20px_50px_rgba(22,18,16,0.14)]">
            {/* Cross-fading Background Visuals */}
            {CATEGORY_TABS.map((tab) => {
              const isCurrent = tab.slug === activeTab.slug;
              return (
                <div
                  key={tab.slug}
                  className={`absolute inset-0 transition-all duration-700 ease-out ${
                    isCurrent
                      ? "opacity-100 scale-100 z-0"
                      : "opacity-0 scale-105 z-0 pointer-events-none"
                  }`}
                >
                  <img
                    src={tab.editorialImage}
                    alt={tab.editorialAlt}
                    className="w-full h-full object-cover object-center"
                    loading={tab.slug === "rings" ? "eager" : "lazy"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161210] via-[#161210]/55 to-[#161210]/30" />
                </div>
              );
            })}

            {/* Top Badges */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 bg-[#182C25]/95 backdrop-blur-sm border border-[#C9A47B]/45 px-3.5 py-1.5 font-inter text-[10px] uppercase tracking-[1.8px] text-[#D6B48F]">
                {activeTab.index} &bull; {activeTab.shortLabel}
              </span>
              {activeData.minPrice && (
                <span className="bg-[#161210]/85 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 font-inter text-[10.5px] tracking-[1.2px] uppercase text-[#FDFCFB]">
                  From {formatUSD(activeData.minPrice)}
                </span>
              )}
            </div>

            {/* Bottom Editorial Narrative + Direct Shop CTA */}
            <div className="relative z-10 mt-auto pt-12">
              <p className="font-inter text-[10.5px] uppercase tracking-[1.8px] text-[#D6B48F] mb-2">
                {activeTab.eyebrow}
              </p>
              <h3 className="font-cormorant text-[34px] sm:text-[42px] leading-[1.08] font-normal text-[#FDFCFB]">
                {activeTab.name}
              </h3>
              <p className="font-inter font-light text-[13.5px] sm:text-[14px] leading-[1.7] text-[#E8DFD8] mt-3 max-w-lg">
                {activeTab.tagline}
              </p>

              {/* Spec Highlights */}
              <div className="flex flex-wrap gap-2 mt-4">
                {activeTab.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 font-inter text-[10px] uppercase tracking-[1.2px] px-2.5 py-1 bg-white/10 backdrop-blur-sm border border-white/15 text-[#FDFCFB]"
                  >
                    <ShieldCheck className="w-3 h-3 text-[#D6B48F]" />
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-6 pt-5 border-t border-white/15">
                <Link
                  href={`/shop?category=${activeTab.slug}`}
                  className="inline-flex items-center gap-2 bg-[#D6B48F] hover:bg-[#FDFCFB] text-[#161210] px-6 py-3.5 font-inter font-medium text-[11px] uppercase tracking-[1.8px] transition-colors"
                >
                  Shop {activeTab.shortLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/custom-order"
                  className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.6px] text-[#FDFCFB] hover:text-[#D6B48F] border-b border-white/30 pb-1 transition-colors"
                >
                  <Compass className="w-3.5 h-3.5 text-[#D6B48F]" />
                  Customize Design
                </Link>
              </div>
            </div>
          </div>

          {/* Right Live Shoppable Product Strip */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#FDFCFB] border border-[#DFD3C3] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-[#EFE8DF]">
              <div>
                <span className="font-inter text-[10px] uppercase tracking-[1.8px] text-[#9A744D] block">
                  Live In {activeTab.name}
                </span>
                <p className="font-cormorant text-[24px] text-[#161210] leading-tight mt-0.5">
                  Select a Metal Finish or Inspect Details
                </p>
              </div>

              <Link
                href={`/shop?category=${activeTab.slug}`}
                className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.5px] font-medium text-[#182C25] hover:text-[#9A744D] transition-colors"
              >
                See All ({activeData.count || displayedItems.length})
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 flex-grow">
                <SkeletonProductCard />
                <SkeletonProductCard />
                <SkeletonProductCard />
              </div>
            ) : hasSingleItem ? (
              /* Balanced 2-Column Stage when category has 1 active piece (never leaves half-row empty) */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-grow items-stretch">
                <div className="h-full">
                  <ProductCard product={displayedItems[0]} rate_999={rate999} compact />
                </div>

                <div className="bg-[#F7F3EE] border border-[#E5DCD2] flex flex-col justify-between overflow-hidden">
                  <div className="aspect-[16/9] max-h-[200px] w-full overflow-hidden bg-[#EFE8DF]">
                    <img
                      src={activeTab.companionCard.image}
                      alt={activeTab.companionCard.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-grow justify-between">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-[#182C25] mb-2">
                        <Ruler className="w-3.5 h-3.5" />
                        <span className="font-inter text-[10px] uppercase tracking-[1.8px] font-medium">
                          {activeTab.companionCard.eyebrow}
                        </span>
                      </div>
                      <h4 className="font-cormorant text-[26px] text-[#161210] leading-snug">
                        {activeTab.companionCard.title}
                      </h4>
                      <p className="font-inter font-light text-[13px] leading-[1.65] text-[#5C4E47] mt-2">
                        {activeTab.companionCard.body}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-6 pt-4 border-t border-[#E5DCD2]">
                      <Link
                        href={activeTab.companionCard.ctaHref}
                        className="inline-flex items-center gap-1.5 bg-[#182C25] hover:bg-[#161210] text-[#FDFCFB] px-4 py-2.5 font-inter text-[10.5px] uppercase tracking-[1.5px] transition-colors"
                      >
                        {activeTab.companionCard.ctaLabel}
                        <ArrowRight className="w-3.5 h-3.5 text-[#D6B48F]" />
                      </Link>
                      <Link
                        href={activeTab.companionCard.secondaryHref}
                        className="font-inter text-[10.5px] uppercase tracking-[1.4px] text-[#3A2D27] hover:text-[#182C25] underline underline-offset-4"
                      >
                        {activeTab.companionCard.secondaryLabel}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : displayedItems.length > 0 ? (
              <div
                className={`grid gap-5 flex-grow ${
                  displayedItems.length === 2
                    ? "grid-cols-1 sm:grid-cols-2"
                    : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                }`}
              >
                {displayedItems.map((product) => (
                  <ProductCard key={product.id} product={product} rate_999={rate999} compact />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-12 px-6 bg-[#F7F3EE] border border-[#E5DCD2] flex-grow">
                <p className="font-cormorant text-[26px] text-[#161210]">
                  Curating New {activeTab.name} Silhouettes
                </p>
                <p className="font-inter font-light text-[13px] text-[#5C4E47] mt-1 max-w-md">
                  Explore our full catalog or request a bespoke piece built to your preferred diamond cut and carat weight.
                </p>
                <Link
                  href="/custom-order"
                  className="mt-5 inline-flex items-center gap-2 bg-[#182C25] text-[#FDFCFB] px-6 py-3 font-inter text-[11px] uppercase tracking-[1.5px]"
                >
                  Request Custom Design <ArrowRight className="w-3.5 h-3.5 text-[#D6B48F]" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
