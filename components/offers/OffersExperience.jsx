"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  ArrowRight,
  SlidersHorizontal,
  ShieldCheck,
  Truck,
  RotateCcw,
  Tag,
  Mail,
  LayoutGrid,
  Grid3x3,
  X,
} from "lucide-react";
import ProductCard from "@/components/shop/ProductCard";
import { supabase, mapSupabaseProduct } from "@/lib/supabase";
import { calculateProductPrice, formatUSD } from "@/lib/priceUtils";

const CATEGORY_LABELS = {
  rings: "Rings",
  earrings: "Earrings",
  necklaces: "Necklaces",
  pendants: "Pendants",
  bracelets: "Bracelets",
  bangles: "Bangles",
  sets: "Bridal Sets",
};

const METAL_FINISH_OPTIONS = [
  { label: "All", swatch: null },
  { label: "White Gold", swatch: "#E5E7EB" },
  { label: "Yellow Gold", swatch: "#E6CA97" },
  { label: "Rose Gold", swatch: "#E8B4A8" },
  { label: "Platinum", swatch: "#D1D5DB" },
];

const BUDGET_OPTIONS = [
  { value: 0, label: "All Budgets" },
  { value: 1200, label: "Under $1,200" },
  { value: 2000, label: "Under $2,000" },
  { value: 2800, label: "Under $2,800" },
];

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "discount_pct", label: "Highest % Off" },
  { value: "savings_usd", label: "Biggest Savings" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
];

function formatCategoryLabel(category) {
  const key = String(category || "").toLowerCase().trim();
  if (CATEGORY_LABELS[key]) return CATEGORY_LABELS[key];
  if (!key) return "Fine Jewelry";
  return key.charAt(0).toUpperCase() + key.slice(1);
}

function getSafePromoCollectionLabel(rawName) {
  const name = String(rawName || "").trim();
  if (!name) return "Select Fine Jewelry";
  if (/promise/i.test(name)) return "Curated Gifting Edit";
  return name;
}

function formatExpiryDate(dateStr) {
  if (!dateStr) return null;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isPromoCurrentlyValid(promo, now) {
  if (!promo?.code) return false;
  if (promo.start_date && now < new Date(promo.start_date)) return false;
  if (promo.end_date) {
    const end = new Date(promo.end_date);
    end.setHours(23, 59, 59, 999);
    if (now > end) return false;
  }
  return true;
}

function matchesMetalFinish(product, targetMetal) {
  if (!targetMetal || targetMetal === "All") return true;
  const target = targetMetal.toLowerCase();
  const variantColors = Array.isArray(product.colour_variants)
    ? product.colour_variants.map((v) => String(v.colour || "").toLowerCase())
    : [];
  const optionColors = Array.isArray(product.colour_options)
    ? product.colour_options.map((c) => String(c || "").toLowerCase())
    : [];
  const allKarats = [
    String(product.karat || "").toLowerCase(),
    ...(Array.isArray(product.available_karats)
      ? product.available_karats.map((k) => String(k || "").toLowerCase())
      : []),
  ];
  const baseMetal = String(product.metalType || product.metal_type || "").toLowerCase();

  if (target === "platinum") {
    return (
      baseMetal.includes("platinum") ||
      allKarats.some((k) => k.includes("platinum")) ||
      variantColors.some((c) => c.includes("platinum"))
    );
  }
  return (
    variantColors.some((c) => c.includes(target)) ||
    optionColors.some((c) => c.includes(target)) ||
    baseMetal === target
  );
}

export default function OffersExperience() {
  const [products, setProducts] = useState([]);
  const [promos, setPromos] = useState([]);
  const [rate999, setRate999] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedMetal, setSelectedMetal] = useState("All");
  const [maxBudget, setMaxBudget] = useState(0);
  const [sortBy, setSortBy] = useState("featured");
  const [gridDensity, setGridDensity] = useState("4col"); // '3col' | '4col' on xl+
  const [copiedCode, setCopiedCode] = useState("");

  const [email, setEmail] = useState("");
  const [isSubmittingEmail, setIsSubmittingEmail] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchOffersData() {
      try {
        const productsQuery = supabase
          .from("products")
          .select("*")
          .not("compare_price", "is", null)
          .eq("is_active", true)
          .order("created_at", { ascending: false });

        const rateQuery = supabase
          .from("gold_rates")
          .select("rate_999")
          .eq("id", 1)
          .maybeSingle();

        const promoQuery = supabase
          .from("promo_codes")
          .select("*, collections(name, slug)")
          .eq("is_active", true)
          .order("discount_percentage", { ascending: false });

        const [productsRes, rateRes, promoRes] = await Promise.all([
          productsQuery,
          rateQuery,
          promoQuery,
        ]);

        if (!isMounted) return;

        let fetchedRate = null;
        if (rateRes.error) {
          console.error("Error fetching gold rate:", rateRes.error);
        } else if (rateRes.data) {
          fetchedRate = rateRes.data.rate_999;
          setRate999(fetchedRate);
        }

        if (productsRes.error) {
          console.error("Error fetching offers from Supabase:", productsRes.error);
        } else if (productsRes.data) {
          const mapped = productsRes.data.map(mapSupabaseProduct);
          const saleProducts = mapped.filter((p) => {
            const { priceVal } = calculateProductPrice(p, fetchedRate);
            return p.comparePriceVal && p.comparePriceVal > priceVal;
          });
          setProducts(saleProducts);
        }

        if (promoRes.error) {
          console.error("Error fetching promo codes:", promoRes.error);
        } else if (promoRes.data) {
          const now = new Date();
          setPromos(promoRes.data.filter((promo) => isPromoCurrentlyValid(promo, now)));
        }
      } catch (err) {
        console.error("Unexpected error fetching offers:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchOffersData();
    return () => {
      isMounted = false;
    };
  }, []);

  const enrichedProducts = useMemo(() => {
    return products.map((product) => {
      const { priceVal } = calculateProductPrice(product, rate999);
      const compareVal = Number(product.comparePriceVal) || 0;
      const savingsUsd = Math.max(0, compareVal - priceVal);
      const discountPct = compareVal > 0 ? Math.round((savingsUsd / compareVal) * 100) : 0;
      return {
        product,
        categoryKey: String(product.category || "").toLowerCase().trim(),
        priceVal,
        savingsUsd,
        discountPct,
      };
    });
  }, [products, rate999]);

  const summaryStats = useMemo(() => {
    if (enrichedProducts.length === 0) {
      return {
        count: 0,
        peakDiscountPct:
          promos.length > 0 ? Math.max(...promos.map((p) => Number(p.discount_percentage) || 0)) : 0,
        maxSavingsUsd: 0,
      };
    }
    const peakProductDiscount = Math.max(...enrichedProducts.map((item) => item.discountPct));
    const peakPromoDiscount =
      promos.length > 0 ? Math.max(...promos.map((p) => Number(p.discount_percentage) || 0)) : 0;
    return {
      count: enrichedProducts.length,
      peakDiscountPct: Math.max(peakProductDiscount, peakPromoDiscount),
      maxSavingsUsd: Math.max(...enrichedProducts.map((item) => item.savingsUsd)),
    };
  }, [enrichedProducts, promos]);

  const categoryTabs = useMemo(() => {
    const counts = new Map();
    enrichedProducts.forEach((item) => {
      if (!item.categoryKey) return;
      counts.set(item.categoryKey, (counts.get(item.categoryKey) || 0) + 1);
    });
    const tabs = [{ key: "all", label: "All Offers", count: enrichedProducts.length }];
    counts.forEach((count, key) => {
      tabs.push({ key, label: formatCategoryLabel(key), count });
    });
    return tabs;
  }, [enrichedProducts]);

  const visibleProducts = useMemo(() => {
    let filtered = enrichedProducts;

    if (selectedCategory !== "all") {
      filtered = filtered.filter((item) => item.categoryKey === selectedCategory);
    }
    if (selectedMetal !== "All") {
      filtered = filtered.filter((item) => matchesMetalFinish(item.product, selectedMetal));
    }
    if (maxBudget > 0) {
      filtered = filtered.filter((item) => item.priceVal <= maxBudget);
    }

    const sorted = [...filtered];
    if (sortBy === "discount_pct") {
      sorted.sort((a, b) => b.discountPct - a.discountPct);
    } else if (sortBy === "savings_usd") {
      sorted.sort((a, b) => b.savingsUsd - a.savingsUsd);
    } else if (sortBy === "price_asc") {
      sorted.sort((a, b) => a.priceVal - b.priceVal);
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => b.priceVal - a.priceVal);
    }
    return sorted;
  }, [enrichedProducts, selectedCategory, selectedMetal, maxBudget, sortBy]);

  const activeFilterChips = useMemo(() => {
    const chips = [];
    if (selectedCategory !== "all") {
      chips.push({
        key: "cat",
        label: formatCategoryLabel(selectedCategory),
        clear: () => setSelectedCategory("all"),
      });
    }
    if (selectedMetal !== "All") {
      chips.push({
        key: "metal",
        label: selectedMetal,
        clear: () => setSelectedMetal("All"),
      });
    }
    if (maxBudget > 0) {
      chips.push({
        key: "budget",
        label: `Under ${formatUSD(maxBudget)}`,
        clear: () => setMaxBudget(0),
      });
    }
    return chips;
  }, [selectedCategory, selectedMetal, maxBudget]);

  const resetOfferFilters = () => {
    setSelectedCategory("all");
    setSelectedMetal("All");
    setMaxBudget(0);
    setSortBy("featured");
  };

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => {
        setCopiedCode((prev) => (prev === code ? "" : prev));
      }, 2200);
    } catch {
      setCopiedCode(code);
    }
  };

  const handleNotifySubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setSubscribeError("Please enter your email address.");
      return;
    }

    setSubscribeError("");
    setIsSubmittingEmail(true);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await response.json();

      if (!response.ok) {
        setSubscribeError(data?.error || "Unable to register your email right now.");
        return;
      }

      setIsSubscribed(true);
      setEmail("");
    } catch {
      setSubscribeError("Connection issue. Please try again in a moment.");
    } finally {
      setIsSubmittingEmail(false);
    }
  };

  return (
    <>
      {/* Option A: Full-Width Atelier Emerald Private Archive Masthead */}
      <section className="w-full bg-[#182C25] text-[#FDFCFB] border-b border-[#C9A47B]/35 px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[0.22em] uppercase text-[#D6B48F] mb-3.5">
              <span className="w-5 h-[1px] bg-[#D6B48F]" aria-hidden="true" />
              Private Archive &amp; Seasonal Privileges
            </span>
            <h1 className="font-cormorant text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.05] text-[#FDFCFB] font-normal">
              Curated <span className="italic text-[#D6B48F]">Markdowns</span> &amp; Privileges
            </h1>
            <p className="font-inter font-light text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#E8DFD8] max-w-2xl mt-4">
              Preferred seasonal pricing on select IGI and GIA-certified lab-grown diamond silhouettes crafted in solid 14K and 18K recycled gold. Limited quantities while pieces remain in stock.
            </p>
          </div>

          {/* Dark Framed Live Metrics Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#11211B] border border-[#C9A47B]/40 p-5 sm:p-6">
              <div className="grid grid-cols-3 divide-x divide-white/10">
                <div className="pr-3 sm:pr-4">
                  <p className="font-inter text-[10px] uppercase tracking-[0.16em] text-[#D6B48F] mb-1.5">
                    Available Now
                  </p>
                  <p className="font-cormorant text-[30px] sm:text-[34px] text-[#FDFCFB] leading-none">
                    {loading ? "—" : `${summaryStats.count}`}
                  </p>
                  <p className="font-inter text-[11px] text-[#CFC7BE] mt-1">
                    {summaryStats.count === 1 ? "Curated piece" : "Curated pieces"}
                  </p>
                </div>

                <div className="px-3 sm:px-4">
                  <p className="font-inter text-[10px] uppercase tracking-[0.16em] text-[#D6B48F] mb-1.5">
                    Savings Up To
                  </p>
                  <p className="font-cormorant text-[30px] sm:text-[34px] text-[#FDFCFB] leading-none">
                    {loading ? "—" : `${summaryStats.peakDiscountPct}%`}
                  </p>
                  <p className="font-inter text-[11px] text-[#CFC7BE] mt-1">
                    {summaryStats.maxSavingsUsd > 0
                      ? `Up to ${formatUSD(summaryStats.maxSavingsUsd)} off`
                      : "Select privileges"}
                  </p>
                </div>

                <div className="pl-3 sm:pl-4">
                  <p className="font-inter text-[10px] uppercase tracking-[0.16em] text-[#D6B48F] mb-1.5">
                    US Shipping
                  </p>
                  <p className="font-cormorant text-[30px] sm:text-[34px] text-[#FDFCFB] leading-none">
                    Free
                  </p>
                  <p className="font-inter text-[11px] text-[#CFC7BE] mt-1">
                    Insured FedEx®
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Checkout Privileges Strip on Warm Travertine */}
      {promos.length > 0 && (
        <section className="w-full bg-[#EFE8DF] border-b border-[#DFD3C3] px-4 sm:px-6 lg:px-8 py-6">
          <div className="w-full">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-3.5">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#182C25]" />
                <span className="font-inter text-[11px] uppercase tracking-[0.18em] text-[#182C25] font-semibold">
                  Active Checkout Privileges
                </span>
              </div>
              <span className="font-inter text-[11.5px] text-[#5C4E47]">
                Click code to copy and apply in your checkout bag
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {promos.map((promo) => {
                const isCopied = copiedCode === promo.code;
                const collectionLabel = getSafePromoCollectionLabel(promo.collections?.name);
                const expiry = formatExpiryDate(promo.end_date);
                const targetHref = promo.collections?.slug
                  ? `/collections/${promo.collections.slug}`
                  : "/shop";

                return (
                  <div
                    key={promo.id || promo.code}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FDFCFB] border border-[#DFD3C3] px-5 py-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center bg-[#182C25] text-[#D6B48F] font-inter text-[11px] font-semibold tracking-[0.14em] uppercase px-2.5 py-1">
                          {promo.discount_percentage}% OFF
                        </span>
                        <p className="font-cormorant text-[23px] text-[#161210] leading-tight">
                          {collectionLabel}
                        </p>
                      </div>
                      <p className="font-inter text-[12px] text-[#5C4E47] mt-1">
                        Apply at checkout{expiry ? ` • Valid through ${expiry}` : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 self-start sm:self-center">
                      <button
                        type="button"
                        onClick={() => handleCopyCode(promo.code)}
                        className="inline-flex items-center gap-2 border border-dashed border-[#182C25]/50 bg-[#EFE8DF] hover:bg-[#182C25] hover:text-[#FDFCFB] px-3.5 py-2 font-inter text-[12px] font-medium tracking-[0.12em] uppercase text-[#161210] transition-colors"
                        aria-label={`Copy promo code ${promo.code}`}
                      >
                        <span>{isCopied ? "Copied" : promo.code}</span>
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-[#D6B48F]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <Link
                        href={targetHref}
                        className="inline-flex items-center gap-1 font-inter text-[11px] uppercase tracking-[0.14em] font-medium text-[#182C25] hover:text-[#9A744D] transition-colors whitespace-nowrap"
                      >
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Full-Width Interactive Sale Grid Section */}
      <section className="w-full bg-[#FDFCFB] py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="w-full">
          {loading ? (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5DCD2] mb-8">
                <div className="h-9 w-56 bg-[#EFE8DF] animate-pulse" />
                <div className="h-9 w-40 bg-[#EFE8DF] animate-pulse" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-3.5 gap-y-6 sm:gap-5">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </div>
            </>
          ) : enrichedProducts.length > 0 ? (
            <>
              {/* Row 1: Category Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4">
                {categoryTabs.map((tab) => {
                  const active = selectedCategory === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setSelectedCategory(tab.key)}
                      className={`shrink-0 px-4 py-2.5 font-inter text-[11.5px] tracking-[0.1em] uppercase transition-colors border ${
                        active
                          ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25]"
                          : "bg-white text-[#3A2D27] border-[#DFD3C3] hover:border-[#182C25]"
                      }`}
                    >
                      {tab.label}
                      <span
                        className={`ml-1.5 text-[10.5px] ${
                          active ? "text-[#D6B48F]" : "text-[#888888]"
                        }`}
                      >
                        ({tab.count})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Row 2: Interactive Metal Swatches, Budget Pills, Density Toggle & Sort */}
              <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-3.5 sm:px-4 bg-[#F7F3EE] border border-[#E2D6C8] mb-5">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Inline Metal Swatches */}
                  <div className="flex items-center gap-1.5">
                    <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-[#6E6059] mr-1">
                      Metal:
                    </span>
                    {METAL_FINISH_OPTIONS.map((metal) => {
                      const active = selectedMetal === metal.label;
                      if (!metal.swatch) {
                        return (
                          <button
                            key={metal.label}
                            type="button"
                            onClick={() => setSelectedMetal("All")}
                            className={`px-2.5 py-1 font-inter text-[10px] uppercase tracking-wider border transition-colors ${
                              active
                                ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25]"
                                : "bg-white text-[#5C4E47] border-[#DFD3C3] hover:border-[#182C25]"
                            }`}
                          >
                            All
                          </button>
                        );
                      }
                      return (
                        <button
                          key={metal.label}
                          type="button"
                          onClick={() =>
                            setSelectedMetal((prev) =>
                              prev === metal.label ? "All" : metal.label
                            )
                          }
                          title={metal.label}
                          aria-label={`Filter offers by ${metal.label}`}
                          className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                            active
                              ? "ring-2 ring-offset-2 ring-[#182C25]"
                              : "ring-1 ring-black/15 hover:ring-[#182C25]"
                          }`}
                          style={{ backgroundColor: metal.swatch }}
                        />
                      );
                    })}
                  </div>

                  {/* Offer Budget Quick-Pills */}
                  <div className="hidden md:flex items-center gap-1.5 pl-3 border-l border-[#DFD3C3]">
                    <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-[#6E6059] mr-1">
                      Budget:
                    </span>
                    {BUDGET_OPTIONS.map((opt) => {
                      const active = maxBudget === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setMaxBudget(opt.value)}
                          className={`px-2.5 py-1.5 font-inter text-[10.5px] uppercase tracking-wider border transition-colors ${
                            active
                              ? "bg-[#182C25] text-[#D6B48F] border-[#182C25]"
                              : "bg-white text-[#3A2D27] border-[#DFD3C3] hover:border-[#182C25]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Controls: Live Count, 3/4 Col Switch & Sort */}
                <div className="flex items-center gap-3 ml-auto">
                  <span className="hidden sm:inline font-inter text-[12px] text-[#5C4E47]">
                    Showing {visibleProducts.length} of {enrichedProducts.length}
                  </span>

                  <div
                    className="hidden xl:inline-flex items-center border border-[#DFD3C3] bg-white p-0.5"
                    role="group"
                    aria-label="Grid density"
                  >
                    <button
                      type="button"
                      onClick={() => setGridDensity("3col")}
                      title="3-Column Editorial View"
                      aria-label="3 columns"
                      className={`p-1.5 transition-colors ${
                        gridDensity === "3col"
                          ? "bg-[#182C25] text-[#D6B48F]"
                          : "text-[#6E6059] hover:text-[#161210]"
                      }`}
                    >
                      <Grid3x3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setGridDensity("4col")}
                      title="4-Column Gallery View"
                      aria-label="4 columns"
                      className={`p-1.5 transition-colors ${
                        gridDensity === "4col"
                          ? "bg-[#182C25] text-[#D6B48F]"
                          : "text-[#6E6059] hover:text-[#161210]"
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 border border-[#DFD3C3] bg-white px-3 py-2">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#182C25]" />
                    <label htmlFor="offers-sort" className="sr-only">
                      Sort offers
                    </label>
                    <select
                      id="offers-sort"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-transparent font-inter text-[11px] uppercase tracking-[1px] font-medium text-[#161210] focus:outline-none cursor-pointer"
                    >
                      {SORT_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          Sort: {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Active Filter Chips */}
              {activeFilterChips.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  {activeFilterChips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={chip.clear}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EFE8DF] border border-[#C9A47B]/60 text-[#161210] font-inter text-[11px] hover:bg-[#182C25] hover:text-[#FDFCFB] transition-colors"
                    >
                      <span>{chip.label}</span>
                      <X className="w-3 h-3" />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={resetOfferFilters}
                    className="inline-flex items-center gap-1 px-2.5 py-1 font-inter text-[10.5px] uppercase tracking-wider text-[#182C25] hover:text-[#9A744D] transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset All</span>
                  </button>
                </div>
              )}

              {visibleProducts.length > 0 ? (
                <div
                  className={`grid grid-cols-2 md:grid-cols-3 gap-x-3.5 gap-y-6 sm:gap-5 xl:gap-6 ${
                    gridDensity === "3col" ? "xl:grid-cols-3" : "xl:grid-cols-4"
                  }`}
                >
                  {visibleProducts.map(({ product }) => (
                    <ProductCard key={product.id} product={product} rate_999={rate999} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-14 border border-[#DFD3C3] bg-[#EFE8DF] px-4">
                  <p className="font-cormorant text-[28px] text-[#161210]">
                    No markdown pieces matched these filter criteria.
                  </p>
                  <button
                    type="button"
                    onClick={resetOfferFilters}
                    className="mt-4 px-7 py-3 bg-[#182C25] text-[#FDFCFB] font-inter text-[11px] uppercase tracking-[0.16em] hover:bg-[#161210] transition-colors"
                  >
                    View All Offers
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Empty State when no discounted products exist */
            <div className="max-w-xl mx-auto text-center py-14 px-6 border border-[#DFD3C3] bg-[#EFE8DF]">
              <p className="font-inter text-[11px] uppercase tracking-[0.2em] text-[#182C25] mb-3 font-medium">
                Private Releases
              </p>
              <h2 className="font-cormorant text-[34px] text-[#161210] font-normal mb-3">
                Seasonal archive offers are currently between releases.
              </h2>
              <p className="font-inter text-[14px] leading-[1.7] text-[#5C4E47] mb-7">
                Join our private list below to receive early access when limited markdown pieces open, or browse our permanent collection.
              </p>

              <NotifyForm
                email={email}
                setEmail={setEmail}
                isSubmitting={isSubmittingEmail}
                isSubscribed={isSubscribed}
                error={subscribeError}
                onSubmit={handleNotifySubmit}
                variant="light"
              />

              <div className="mt-7 pt-6 border-t border-[#DFD3C3]">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 font-inter text-[12px] uppercase tracking-[0.16em] font-medium text-[#182C25] hover:text-[#9A744D] transition-colors"
                >
                  Explore Full Collection <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* US Collector Assurances in Travertine & Emerald */}
      <section className="w-full bg-[#EFE8DF] border-y border-[#DFD3C3] py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-7">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-[#182C25] text-[#D6B48F] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4 stroke-[1.6]" />
            </div>
            <div>
              <h3 className="font-cormorant text-[23px] text-[#161210] font-normal">
                IGI &amp; GIA Certified
              </h3>
              <p className="font-inter text-[13px] leading-[1.6] text-[#5C4E47] mt-1">
                Every seasonal offer includes full independent diamond grading documentation and laser girdle verification.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-[#182C25] text-[#D6B48F] flex items-center justify-center shrink-0 mt-0.5">
              <Truck className="w-4 h-4 stroke-[1.6]" />
            </div>
            <div>
              <h3 className="font-cormorant text-[23px] text-[#161210] font-normal">
                Free US Insured Shipping
              </h3>
              <p className="font-inter text-[13px] leading-[1.6] text-[#5C4E47] mt-1">
                Complimentary tracked FedEx® delivery with adult signature protection across all 50 US states.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-[#182C25] text-[#D6B48F] flex items-center justify-center shrink-0 mt-0.5">
              <RotateCcw className="w-4 h-4 stroke-[1.6]" />
            </div>
            <div>
              <h3 className="font-cormorant text-[23px] text-[#161210] font-normal">
                30-Day Easy Returns
              </h3>
              <p className="font-inter text-[13px] leading-[1.6] text-[#5C4E47] mt-1">
                All archive and seasonal markdown purchases retain the same 30-day return privilege as our core collection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Persistent Atelier Noir Private Release Alerts Band */}
      <section className="w-full bg-[#161210] text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-[#182C25] border border-[#C9A47B]/40 px-3 py-1 text-[#D6B48F] mb-3.5">
              <Mail className="w-3.5 h-3.5" />
              <span className="font-inter text-[10px] uppercase tracking-[0.2em]">
                Private Release Alerts
              </span>
            </div>
            <h2 className="font-cormorant text-[34px] sm:text-[42px] leading-tight font-normal text-white">
              First access to upcoming seasonal markdowns.
            </h2>
            <p className="font-inter font-light text-[14px] leading-[1.7] text-[#CFC7BE] mt-2 max-w-xl">
              Receive quiet, direct notifications whenever select engagement silhouettes or ready-to-ship fine jewelry pieces open at preferred pricing.
            </p>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <NotifyForm
              email={email}
              setEmail={setEmail}
              isSubmitting={isSubmittingEmail}
              isSubscribed={isSubscribed}
              error={subscribeError}
              onSubmit={handleNotifySubmit}
              variant="dark"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function NotifyForm({
  email,
  setEmail,
  isSubmitting,
  isSubscribed,
  error,
  onSubmit,
  variant = "dark",
}) {
  if (isSubscribed) {
    return (
      <div
        className={`p-4 border-l-[3px] border-[#D6B48F] font-inter text-[14px] ${
          variant === "dark"
            ? "bg-[#182C25] text-[#FDFCFB]"
            : "bg-[#FDFCFB] text-[#161210]"
        }`}
      >
        You are on the private offers list. Watch your inbox for our next curated release.
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3 w-full">
        <label htmlFor={`offers-notify-email-${variant}`} className="sr-only">
          Email address
        </label>
        <input
          id={`offers-notify-email-${variant}`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          required
          disabled={isSubmitting}
          className={`flex-grow px-4 py-3.5 font-inter text-[14px] focus:outline-none transition-colors ${
            variant === "dark"
              ? "bg-[#FDFCFB] text-[#161210] border border-transparent focus:border-[#D6B48F]"
              : "bg-white text-[#161210] border border-[#DFD3C3] focus:border-[#182C25]"
          }`}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className={`px-7 py-3.5 font-inter font-medium text-[11px] tracking-[1.8px] uppercase transition-colors duration-300 whitespace-nowrap disabled:opacity-60 ${
            variant === "dark"
              ? "bg-[#D6B48F] text-[#161210] hover:bg-white"
              : "bg-[#182C25] text-white hover:bg-[#161210]"
          }`}
        >
          {isSubmitting ? "Registering..." : "Notify Me"}
        </button>
      </form>
      {error && (
        <p
          className={`mt-2.5 font-inter text-[12px] ${
            variant === "dark" ? "text-[#FCA5A5]" : "text-[#B91C1C]"
          }`}
        >
          {error}
        </p>
      )}
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-[#FDFCFB] border border-[#E2D6C8] flex flex-col overflow-hidden h-full animate-pulse">
      <div className="aspect-square w-full bg-[#EFE8DF]" />
      <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-3 pb-12">
        <div className="h-[10px] w-20 bg-[#EFE8DF]" />
        <div className="h-5 w-5/6 bg-[#EFE8DF]" />
        <div className="mt-auto space-y-2">
          <div className="h-[18px] w-24 bg-[#EFE8DF]" />
          <div className="h-[14px] w-16 bg-[#EFE8DF]" />
        </div>
      </div>
    </div>
  );
}
