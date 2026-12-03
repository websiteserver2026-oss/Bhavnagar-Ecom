"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/shop/ProductCard";
import { supabase, mapSupabaseProduct } from "@/lib/supabase";
import { useCart } from "@/lib/CartContext";
import { calculateProductPrice, formatUSD } from "@/lib/priceUtils";
import { Heart, ShoppingBag, Trash2, ShieldCheck, ArrowRight, Check } from "lucide-react";

function SkeletonCard() {
  return (
    <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-sm flex flex-col overflow-hidden h-full">
      <div className="aspect-square w-full bg-[#F5EFEB] animate-pulse" />
      <div className="p-5 flex flex-col flex-grow space-y-3">
        <div className="h-[10px] w-20 bg-[#F5EFEB] animate-pulse rounded" />
        <div className="h-5 w-5/6 bg-[#F5EFEB] animate-pulse rounded" />
        <div className="mt-auto pt-4 space-y-2">
          <div className="h-[18px] w-24 bg-[#F5EFEB] animate-pulse rounded" />
          <div className="h-[14px] w-16 bg-[#F5EFEB] animate-pulse rounded" />
        </div>
      </div>
    </div>
  );
}

const DISCOVERY_SHORTCUTS = [
  { label: "Engagement Rings", href: "/shop?category=rings" },
  { label: "Diamond Studs", href: "/shop?category=earrings" },
  { label: "Tennis Bracelets", href: "/shop?category=bracelets" },
  { label: "Pendants & Necklaces", href: "/shop?category=necklaces" },
];

export default function WishlistPage() {
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [rate999, setRate999] = useState(null);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [confirmClear, setConfirmClear] = useState(false);
  const [movedAllNotice, setMovedAllNotice] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const { addToCart, openCart } = useCart();

  // Initial load: read wishlist IDs, gold rate, saved items, and 4 featured signature picks
  useEffect(() => {
    if (typeof window !== "undefined") {
      document.title = "Saved Edit | Blush & Brilliance";
    }

    const loadInitial = async () => {
      try {
        const stored =
          typeof window !== "undefined" ? localStorage.getItem("ira-wishlist") : null;
        const parsedIds = stored ? JSON.parse(stored) : [];
        const ids = Array.isArray(parsedIds) ? parsedIds : [];
        setWishlistIds(ids);

        const rateReq = supabase
          .from("gold_rates")
          .select("rate_999")
          .eq("id", 1)
          .maybeSingle();

        const featuredReq = supabase
          .from("products")
          .select("*")
          .eq("is_active", true)
          .order("is_featured", { ascending: false })
          .order("created_at", { ascending: false })
          .limit(4);

        const savedReq =
          ids.length > 0
            ? supabase
                .from("products")
                .select("*")
                .in(
                  "id",
                  ids.map((id) => (isNaN(Number(id)) ? id : Number(id)))
                )
                .eq("is_active", true)
            : Promise.resolve({ data: [], error: null });

        const [rateRes, featuredRes, savedRes] = await Promise.all([
          rateReq,
          featuredReq,
          savedReq,
        ]);

        if (!rateRes.error && rateRes.data) {
          setRate999(rateRes.data.rate_999);
        }
        if (!featuredRes.error && featuredRes.data) {
          setFeaturedProducts(featuredRes.data.map(mapSupabaseProduct));
        }
        if (!savedRes.error && savedRes.data) {
          setProducts(savedRes.data.map(mapSupabaseProduct));
        }
      } catch (err) {
        console.error("Unexpected error loading wishlist:", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadInitial();
  }, []);

  // Two-way live sync when Heart toggle is clicked anywhere on the page
  useEffect(() => {
    const handleWishlistUpdate = async () => {
      try {
        const stored =
          typeof window !== "undefined" ? localStorage.getItem("ira-wishlist") : null;
        const parsedIds = stored ? JSON.parse(stored) : [];
        const ids = Array.isArray(parsedIds) ? parsedIds : [];
        const stringIds = ids.map(String);
        setWishlistIds(ids);

        if (stringIds.length === 0) {
          setProducts([]);
          setSelectedCategory("all");
          return;
        }

        // Check if any newly saved ID is missing from current products
        setProducts((prev) => {
          const existingMap = new Map(prev.map((p) => [String(p.id), p]));
          const featuredMap = new Map(featuredProducts.map((p) => [String(p.id), p]));
          const nextList = [];

          for (const sid of stringIds) {
            if (existingMap.has(sid)) nextList.push(existingMap.get(sid));
            else if (featuredMap.has(sid)) nextList.push(featuredMap.get(sid));
          }

          if (nextList.length === stringIds.length) {
            return nextList;
          }
          return prev.filter((p) => stringIds.includes(String(p.id)));
        });
      } catch (err) {
        console.error("Error syncing wishlist on update:", err);
      }
    };

    window.addEventListener("wishlist-updated", handleWishlistUpdate);
    return () => {
      window.removeEventListener("wishlist-updated", handleWishlistUpdate);
    };
  }, [featuredProducts]);

  // Distinct category pills from saved products
  const savedCategories = useMemo(() => {
    const set = new Set(
      products.map((p) => String(p.category || "").trim()).filter(Boolean)
    );
    return Array.from(set);
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return products;
    return products.filter(
      (p) =>
        String(p.category || "").toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [products, selectedCategory]);

  // Estimated USD Portfolio Total
  const totalSavedValue = useMemo(() => {
    return products.reduce((sum, p) => {
      const { priceVal } = calculateProductPrice(p, rate999);
      return sum + (Number(priceVal) || 0);
    }, 0);
  }, [products, rate999]);

  const handleClearWishlist = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("ira-wishlist", JSON.stringify([]));
      window.dispatchEvent(new Event("wishlist-updated"));
    }
    setProducts([]);
    setWishlistIds([]);
    setConfirmClear(false);
    setSelectedCategory("all");
  };

  const handleMoveAllToBag = () => {
    const inStockItems = products.filter(
      (p) => (p?.stock_quantity ?? p?.stock ?? 0) > 0
    );
    const itemsToMove = inStockItems.length > 0 ? inStockItems : products;

    itemsToMove.forEach((product) => {
      const defaultSize = product.size_options?.[0] || null;
      const defaultMetal =
        product.colour_variants?.[0]?.colour ||
        product.colour_options?.[0] ||
        null;
      addToCart(product, defaultSize, defaultMetal);
    });

    setMovedAllNotice(true);
    setTimeout(() => setMovedAllNotice(false), 3000);
    openCart();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#3A2D27]">
      <Navbar />

      <main className="flex-grow">
        {/* 1. Editorial Saved Edit Header */}
        <section className="w-full bg-[#F5EFEB] border-b border-[#E8DFD8] py-12 md:py-16 px-6 sm:px-10 lg:px-12">
          <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <Heart className="w-3.5 h-3.5 text-[#9E7652]" />
                <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652]">
                  Saved Edit &bull; Blush &amp; Brilliance
                </span>
              </div>
              <h1 className="font-cormorant font-normal text-[40px] sm:text-[52px] text-[#3A2D27] leading-[1.06]">
                My Saved Jewelry
              </h1>
              <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#3A2D27]/75 mt-2.5 max-w-xl">
                Compare your favorite lab-grown diamond silhouettes, switch between 14K/18K gold tones, and move pieces seamlessly to your bag.
              </p>
            </div>

            {!isLoading && products.length > 0 ? (
              <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[6px] px-6 py-4 flex flex-wrap items-center gap-6 shadow-[0_4px_18px_rgba(58,45,39,0.04)] shrink-0">
                <div>
                  <span className="block font-inter text-[10px] uppercase tracking-[1.6px] text-[#3A2D27]/55">
                    Saved Pieces
                  </span>
                  <span className="block font-cormorant text-[26px] text-[#3A2D27] leading-none mt-1">
                    {products.length} {products.length === 1 ? "Piece" : "Pieces"}
                  </span>
                </div>
                <div className="w-[1px] h-9 bg-[#E8DFD8]" aria-hidden="true" />
                <div>
                  <span className="block font-inter text-[10px] uppercase tracking-[1.6px] text-[#3A2D27]/55">
                    Estimated Total
                  </span>
                  <span className="block font-cormorant text-[26px] text-[#3A2D27] leading-none mt-1">
                    {formatUSD(totalSavedValue)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleMoveAllToBag}
                  className="inline-flex items-center gap-2 bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[11px] uppercase tracking-[1.6px] px-5 py-3.5 rounded-[2px] transition-colors"
                >
                  {movedAllNotice ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#CFA886]" />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5 text-[#CFA886]" />
                      Move All to Bag
                    </>
                  )}
                </button>
              </div>
            ) : (
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors self-start lg:self-auto"
              >
                Explore All Jewelry
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </section>

        {/* 2. Wishlist Grid or Empty Discovery */}
        <section className="bg-[#FDFCFB] py-14 md:py-20 px-6 sm:px-10 lg:px-12">
          <div className="max-w-[1280px] mx-auto w-full">
            {isLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </div>
            ) : products.length > 0 ? (
              <div>
                {/* Smart Filter & Clear Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E8DFD8]">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCategory("all")}
                      className={`px-4 py-2 rounded-full font-inter text-[11px] uppercase tracking-[1.3px] border transition-colors ${
                        selectedCategory === "all"
                          ? "bg-[#3A2D27] text-[#FDFCFB] border-[#3A2D27]"
                          : "bg-[#F5EFEB]/70 text-[#3A2D27] border-[#E8DFD8] hover:border-[#CFA886]"
                      }`}
                    >
                      All Saved ({products.length})
                    </button>
                    {savedCategories.length > 1 &&
                      savedCategories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-4 py-2 rounded-full font-inter text-[11px] uppercase tracking-[1.3px] border transition-colors ${
                            selectedCategory.toLowerCase() === cat.toLowerCase()
                              ? "bg-[#3A2D27] text-[#FDFCFB] border-[#3A2D27]"
                              : "bg-[#F5EFEB]/70 text-[#3A2D27] border-[#E8DFD8] hover:border-[#CFA886]"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                  </div>

                  {/* Two-step Clear Saved List */}
                  <div className="flex items-center gap-3">
                    {!confirmClear ? (
                      <button
                        type="button"
                        onClick={() => setConfirmClear(true)}
                        className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.4px] text-[#3A2D27]/60 hover:text-[#3A2D27] transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Clear Saved List
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 bg-[#F5EFEB] border border-[#CFA886] rounded-[4px] px-3 py-1.5">
                        <span className="font-inter text-[11px] text-[#3A2D27]">
                          Remove all {products.length}?
                        </span>
                        <button
                          type="button"
                          onClick={handleClearWishlist}
                          className="font-inter text-[11px] font-semibold uppercase tracking-[1px] text-[#9E3B2B] hover:underline"
                        >
                          Yes, Clear
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmClear(false)}
                          className="font-inter text-[11px] text-[#3A2D27]/70 hover:text-[#3A2D27]"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Responsive Product Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      rate_999={rate999}
                    />
                  ))}
                </div>

                <div className="mt-14 pt-8 border-t border-[#E8DFD8] flex flex-wrap items-center justify-between gap-4">
                  <p className="font-inter font-light text-[13px] text-[#3A2D27]/70">
                    Tip: Tap the heart icon on any card to adjust your edit, or select a metal swatch to preview 14K White, Yellow, or Rose Gold.
                  </p>
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 border border-[#3A2D27] text-[#3A2D27] hover:bg-[#3A2D27] hover:text-[#FDFCFB] font-inter font-medium text-[11px] uppercase tracking-[1.6px] px-6 py-3.5 rounded-[2px] transition-colors"
                  >
                    Continue Browsing
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              /* Empty State + Live Signature Pieces to Start Saving */
              <div className="space-y-16">
                <div className="bg-[#F5EFEB]/70 border border-[#E8DFD8] rounded-[8px] py-12 px-6 text-center max-w-2xl mx-auto">
                  <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[#FDFCFB] border border-[#CFA886]/50 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-[#9E7652] stroke-[1.5]" />
                  </div>
                  <h2 className="font-cormorant text-[32px] sm:text-[36px] text-[#3A2D27] font-normal mb-2">
                    Your Saved Edit Is Empty
                  </h2>
                  <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#3A2D27]/75 max-w-md mx-auto mb-7">
                    Tap the heart icon on any ring, earring, or bracelet to compare settings side by side here.
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    {DISCOVERY_SHORTCUTS.map((sc) => (
                      <Link
                        key={sc.href}
                        href={sc.href}
                        className="px-4 py-2 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.2px] text-[#3A2D27] transition-colors"
                      >
                        {sc.label}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Live Bestsellers Row */}
                {featuredProducts.length > 0 && (
                  <div>
                    <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                      <div>
                        <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2">
                          Curated Signatures
                        </span>
                        <h3 className="font-cormorant font-normal text-[30px] sm:text-[36px] text-[#3A2D27] leading-tight">
                          Start Saving From Our Latest Pieces
                        </h3>
                      </div>
                      <Link
                        href="/shop"
                        className="inline-flex items-center gap-1.5 font-inter font-medium text-[11px] uppercase tracking-[1.6px] text-[#3A2D27] hover:text-[#9E7652] transition-colors"
                      >
                        View Full Catalog
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
                      {featuredProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          rate_999={rate999}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* 3. Concierge & Custom Order Bridge Above Footer */}
        <section className="w-full bg-[#F5EFEB] border-t border-[#E8DFD8] py-14 px-6 sm:px-10 lg:px-12">
          <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-7">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-11 h-11 rounded-full bg-[#3A2D27] text-[#CFA886] flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5 stroke-[1.5]" />
              </div>
              <div>
                <h2 className="font-cormorant text-[26px] sm:text-[28px] text-[#3A2D27] leading-tight">
                  Comparing Two Settings or Gold Tones?
                </h2>
                <p className="font-inter font-light text-[13px] sm:text-[14px] text-[#3A2D27]/75 leading-relaxed mt-1">
                  Need a saved solitaire in another diamond carat, custom US ring size, or hidden halo variation? All US orders include insured FedEx® signature delivery and 30-day complimentary returns.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                href="/custom-order"
                className="inline-flex items-center justify-center bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-6 py-4 rounded-[2px] transition-colors"
              >
                Customize a Saved Piece
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border border-[#3A2D27] text-[#3A2D27] hover:bg-[#3A2D27] hover:text-[#FDFCFB] font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-6 py-4 rounded-[2px] transition-colors"
              >
                Ask Concierge
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
