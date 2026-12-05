"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Tag } from "lucide-react";
import ProductCard from "@/components/shop/ProductCard";
import { supabase, mapSupabaseProduct } from "@/lib/supabase";
import { calculateProductPrice } from "@/lib/priceUtils";

const EDIT_LENSES = [
  { key: "all", label: "All Bestsellers" },
  { key: "offers", label: "Seasonal Offers" },
  { key: "bridal", label: "Engagement & Bridal" },
  { key: "everyday", label: "Everyday Fine" },
];

function SkeletonCard() {
  return (
    <div className="bg-[#FDFCFB] border border-[#E5DCD2] flex flex-col overflow-hidden h-full">
      <div className="aspect-[5/4] w-full bg-[#EFE8DF] animate-pulse" />
      <div className="p-4 flex flex-col flex-grow space-y-3 pb-10">
        <div className="h-[10px] w-20 bg-[#EFE8DF] animate-pulse" />
        <div className="h-5 w-5/6 bg-[#EFE8DF] animate-pulse" />
        <div className="mt-auto space-y-2">
          <div className="h-[18px] w-24 bg-[#EFE8DF] animate-pulse" />
          <div className="h-[14px] w-16 bg-[#EFE8DF] animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [rate999, setRate999] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeLens, setActiveLens] = useState("all");
  const [startIndex, setStartIndex] = useState(0);

  const mobileTrackRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchFeaturedAndRate() {
      try {
        const productsQuery = supabase
          .from("products")
          .select("*")
          .eq("is_featured", true)
          .eq("is_active", true)
          .order("created_at", { ascending: false })
          .limit(8);

        const rateQuery = supabase
          .from("gold_rates")
          .select("rate_999")
          .eq("id", 1)
          .maybeSingle();

        const [productsRes, rateRes] = await Promise.all([productsQuery, rateQuery]);
        if (!isMounted) return;

        if (rateRes.error) {
          console.error("Error fetching gold rate:", rateRes.error);
        } else if (rateRes.data) {
          setRate999(rateRes.data.rate_999);
        }

        if (productsRes.error) {
          console.error("Error fetching featured products from Supabase:", productsRes.error);
        } else if (productsRes.data) {
          setProducts(productsRes.data.map(mapSupabaseProduct));
        }
      } catch (err) {
        console.error("Unexpected error fetching featured products:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    fetchFeaturedAndRate();
    return () => {
      isMounted = false;
    };
  }, []);

  const lensBuckets = useMemo(() => {
    const offers = [];
    const bridal = [];
    const everyday = [];

    products.forEach((product) => {
      const cat = String(product.category || "").toLowerCase().trim();
      const { priceVal } = calculateProductPrice(product, rate999);
      const isDiscounted = product.comparePriceVal && product.comparePriceVal > priceVal;

      if (isDiscounted) offers.push(product);
      if (["rings", "sets"].includes(cat)) bridal.push(product);
      if (["earrings", "necklaces", "bracelets", "bangles", "pendants"].includes(cat)) {
        everyday.push(product);
      }
    });

    return {
      all: products,
      offers,
      bridal,
      everyday,
    };
  }, [products, rate999]);

  const availableLenses = useMemo(() => {
    return EDIT_LENSES.filter((lens) => (lensBuckets[lens.key]?.length || 0) > 0).map((lens) => ({
      ...lens,
      count: lensBuckets[lens.key]?.length || 0,
    }));
  }, [lensBuckets]);

  const filteredProducts = useMemo(() => {
    return lensBuckets[activeLens] || products;
  }, [lensBuckets, activeLens, products]);

  // Reset carousel scroll index cleanly when switching lenses
  useEffect(() => {
    setStartIndex(0);
    if (mobileTrackRef.current) {
      mobileTrackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, [activeLens]);

  const desktopVisibleCount = 4;
  const maxDesktopIndex = Math.max(0, filteredProducts.length - desktopVisibleCount);
  const clampedStart = Math.min(startIndex, maxDesktopIndex);

  const handleDesktopPrev = () => {
    setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const handleDesktopNext = () => {
    setStartIndex((prev) => (prev >= maxDesktopIndex ? 0 : prev + 1));
  };

  const handleMobileScroll = (direction) => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.8);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const progressRatio =
    filteredProducts.length <= desktopVisibleCount
      ? 100
      : ((clampedStart + desktopVisibleCount) / filteredProducts.length) * 100;

  return (
    <section
      aria-labelledby="signature-edit-heading"
      className="w-full bg-[#FDFCFB] py-14 md:py-20 px-4 sm:px-6 lg:px-8 select-none"
    >
      <div className="w-full">
        {/* Asymmetric Editorial Masthead */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E5DCD2] mb-7">
          <div>
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#182C25] mb-2.5">
              <span className="w-5 h-[1px] bg-[#C9A47B]" aria-hidden="true" />
              The Signature Edit
            </span>
            <h2
              id="signature-edit-heading"
              className="font-cormorant font-normal text-[34px] sm:text-[42px] lg:text-[46px] text-[#161210] tracking-tight leading-[1.08]"
            >
              Collector Favorites <span className="italic text-[#7A5B47]">&amp; Everyday Icons</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:pb-1">
            <Link
              href="/offers"
              className="inline-flex items-center gap-2 border border-[#182C25]/25 bg-[#F4F7F5] hover:bg-[#182C25] text-[#182C25] hover:text-[#FDFCFB] px-4 py-2.5 font-inter text-[11px] uppercase tracking-[1.5px] font-medium transition-colors"
            >
              <Tag className="w-3.5 h-3.5" />
              Seasonal Offers
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.8px] font-medium text-[#161210] hover:text-[#182C25] border-b border-[#161210] pb-1 transition-colors"
            >
              Shop Full Collection <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Lens Filter Bar + Desktop Carousel Controls */}
        {!isLoading && availableLenses.length > 0 && (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
            <div
              role="tablist"
              aria-label="Filter signature pieces"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0"
            >
              {availableLenses.map((lens) => {
                const active = activeLens === lens.key;
                return (
                  <button
                    key={lens.key}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveLens(lens.key)}
                    className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 font-inter text-[11px] uppercase tracking-[1.4px] transition-colors border ${
                      active
                        ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25]"
                        : "bg-white text-[#3A2D27] border-[#E5DCD2] hover:border-[#182C25]"
                    }`}
                  >
                    <span>{lens.label}</span>
                    <span
                      className={`text-[10px] ${
                        active ? "text-[#D6B48F]" : "text-[#888888]"
                      }`}
                    >
                      ({lens.count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Counter & Controls */}
            <div className="hidden lg:flex items-center gap-4 shrink-0">
              <span className="font-inter text-[11.5px] tracking-[0.8px] uppercase text-[#6E6059]">
                Showing {Math.min(clampedStart + 1, filteredProducts.length)}–
                {Math.min(clampedStart + desktopVisibleCount, filteredProducts.length)} of{" "}
                {filteredProducts.length}
              </span>

              {filteredProducts.length > desktopVisibleCount && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDesktopPrev}
                    disabled={clampedStart === 0}
                    aria-label="Previous signature pieces"
                    className="w-9 h-9 border border-[#E5DCD2] bg-white text-[#161210] flex items-center justify-center transition-colors hover:border-[#182C25] hover:bg-[#182C25] hover:text-[#FDFCFB] disabled:opacity-35 disabled:pointer-events-none"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleDesktopNext}
                    aria-label="Next signature pieces"
                    className="w-9 h-9 border border-[#E5DCD2] bg-white text-[#161210] flex items-center justify-center transition-colors hover:border-[#182C25] hover:bg-[#182C25] hover:text-[#FDFCFB]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, idx) => (
              <SkeletonCard key={idx} />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <>
            {/* DESKTOP (lg+): 4-Card Sliding Carousel Rail */}
            <div className="hidden lg:block">
              <div className="overflow-hidden w-full">
                <div
                  className="flex -mx-2.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: `translateX(-${clampedStart * 25}%)`,
                  }}
                >
                  {filteredProducts.map((product) => (
                    <div key={product.id} className="w-1/4 shrink-0 px-2.5">
                      <ProductCard product={product} rate_999={rate999} compact />
                    </div>
                  ))}
                </div>
              </div>

              {/* Carousel Progress Track */}
              {filteredProducts.length > desktopVisibleCount && (
                <div className="mt-7 flex items-center gap-4">
                  <div className="flex-grow h-[2px] bg-[#E5DCD2] overflow-hidden">
                    <div
                      className="h-full bg-[#182C25] transition-all duration-500"
                      style={{ width: `${progressRatio}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: maxDesktopIndex + 1 }).map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setStartIndex(idx)}
                        aria-label={`Jump to carousel position ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          clampedStart === idx
                            ? "w-6 bg-[#182C25]"
                            : "w-1.5 bg-[#161210]/20 hover:bg-[#161210]/45"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* MOBILE & TABLET (< lg): Smooth Native Snap Carousel + Step Arrows */}
            <div className="lg:hidden">
              <div
                ref={mobileTrackRef}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
              >
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="w-[80%] sm:w-[46%] md:w-[32%] shrink-0 snap-start"
                  >
                    <ProductCard product={product} rate_999={rate999} compact />
                  </div>
                ))}
              </div>

              {filteredProducts.length > 1 && (
                <div className="flex items-center justify-between mt-4">
                  <span className="font-inter text-[11px] uppercase tracking-[1.2px] text-[#6E6059]">
                    Swipe to explore {filteredProducts.length} icons
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleMobileScroll(-1)}
                      aria-label="Scroll left"
                      className="w-8 h-8 border border-[#E5DCD2] bg-white text-[#161210] flex items-center justify-center"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMobileScroll(1)}
                      aria-label="Scroll right"
                      className="w-8 h-8 border border-[#E5DCD2] bg-white text-[#161210] flex items-center justify-center"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-[#3A2D27]/15 bg-[#EFE8DF] px-4">
            <p className="font-inter font-light text-[14px] text-[#5C4E47]">
              No signature jewelry pieces match this selection right now.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
