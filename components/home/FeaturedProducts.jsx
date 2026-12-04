"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";
import ProductCard from "@/components/shop/ProductCard";
import { supabase, mapSupabaseProduct } from "@/lib/supabase";

const CATEGORY_LABELS = {
  rings: "Rings",
  earrings: "Earrings",
  necklaces: "Necklaces",
  bracelets: "Bracelets",
  pendants: "Pendants",
  sets: "Bridal Sets",
};

function SkeletonCard() {
  return (
    <div className="flex flex-col overflow-hidden h-full">
      <div className="aspect-square w-full bg-[#EFE8DF] animate-pulse" />
      <div className="p-6 flex flex-col flex-grow space-y-4 pb-16">
        <div className="h-[10px] w-20 bg-[#EFE8DF] animate-pulse rounded" />
        <div className="h-5 w-5/6 bg-[#EFE8DF] animate-pulse rounded" />
        <div className="mt-auto space-y-2">
          <div className="h-[18px] w-24 bg-[#EFE8DF] animate-pulse rounded" />
          <div className="h-[14px] w-16 bg-[#EFE8DF] animate-pulse rounded" />
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [rate999, setRate999] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    async function fetchFeaturedAndRate() {
      try {
        const productsQuery = supabase
          .from("products")
          .select("*")
          .eq("is_featured", true)
          .eq("is_active", true)
          .limit(6);

        const rateQuery = supabase
          .from("gold_rates")
          .select("rate_999")
          .eq("id", 1)
          .maybeSingle();

        const [productsRes, rateRes] = await Promise.all([productsQuery, rateQuery]);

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
        setIsLoading(false);
      }
    }
    fetchFeaturedAndRate();
  }, []);

  const filterTabs = useMemo(() => {
    const seen = new Map();
    products.forEach((p) => {
      const key = String(p.category || "").toLowerCase().trim();
      if (!key) return;
      seen.set(key, (seen.get(key) || 0) + 1);
    });
    const tabs = [{ key: "all", label: "All Signatures" }];
    seen.forEach((_, key) => {
      tabs.push({
        key,
        label: CATEGORY_LABELS[key] || key.charAt(0).toUpperCase() + key.slice(1),
      });
    });
    return tabs;
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter(
      (p) => String(p.category || "").toLowerCase().trim() === activeCategory
    );
  }, [products, activeCategory]);

  return (
    <section className="w-full bg-[#FDFCFB] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="w-full">
        {/* Asymmetric Editorial Masthead */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5DCD2] mb-10">
          <div>
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#182C25] mb-3">
              <span className="w-5 h-[1px] bg-[#C9A47B]" aria-hidden="true" />
              The Signature Edit
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] md:text-[48px] text-[#161210] tracking-tight leading-[1.08]">
              Collector Favorites <span className="italic text-[#7A5B47]">&amp; Everyday Icons</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:pb-1">
            <Link
              href="/offers"
              className="inline-flex items-center gap-2 border border-[#182C25]/25 bg-[#F4F7F5] hover:bg-[#182C25] text-[#182C25] hover:text-[#FDFCFB] px-4 py-2.5 font-inter text-[11px] uppercase tracking-[1.5px] font-medium transition-colors"
            >
              <Tag className="w-3.5 h-3.5" />
              Seasonal Offers
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.8px] font-medium text-[#161210] hover:text-[#182C25] border-b border-[#161210] pb-1 transition-colors self-start sm:self-center"
            >
              Shop Full Collection <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Category Pill Bar */}
        {!isLoading && filterTabs.length > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap items-center gap-2">
              {filterTabs.map((tab) => {
                const active = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveCategory(tab.key)}
                    className={`px-4 py-2 font-inter text-[11px] uppercase tracking-[1.4px] transition-colors border ${
                      active
                        ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25]"
                        : "bg-white text-[#3A2D27] border-[#E5DCD2] hover:border-[#182C25]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <p className="font-inter text-[12px] text-[#6E6059]">
              Interactive metal finishes shown on every piece
            </p>
          </div>
        )}

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {Array.from({ length: 3 }).map((_, idx) => (
              <SkeletonCard key={idx} />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} rate_999={rate999} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-[#3A2D27]/15 bg-[#EFE8DF] px-4">
            <p className="font-inter font-light text-[14px] text-[#5C4E47]">
              No signature jewelry pieces available in this filter right now.
            </p>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="flex justify-center mt-14">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2.5 bg-[#161210] text-[#FDFCFB] border border-[#161210] font-inter font-medium text-[11px] uppercase tracking-[2.2px] px-9 py-4 transition-all duration-300 hover:bg-[#182C25] hover:border-[#182C25]"
          >
            Explore All Fine Jewelry <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
