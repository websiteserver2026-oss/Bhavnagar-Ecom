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
  sets: "Bridal Sets",
};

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

export default function OffersExperience() {
  const [products, setProducts] = useState([]);
  const [promos, setPromos] = useState([]);
  const [rate999, setRate999] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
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
        peakDiscountPct: promos.length > 0 ? Math.max(...promos.map((p) => Number(p.discount_percentage) || 0)) : 0,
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
    const filtered =
      selectedCategory === "all"
        ? enrichedProducts
        : enrichedProducts.filter((item) => item.categoryKey === selectedCategory);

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
  }, [enrichedProducts, selectedCategory, sortBy]);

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
      {/* Editorial Cream Masthead */}
      <section className="bg-[#F5EFEB] border-b border-[#E5D2B5]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="font-inter text-[11px] uppercase tracking-[0.22em] text-[#9A744D] font-medium mb-4">
                Private Archive &amp; Seasonal Privileges
              </p>
              <h1 className="font-cormorant text-[44px] sm:text-[56px] lg:text-[64px] leading-[1.05] text-[#3A2D27] font-normal">
                Curated <span className="italic text-[#7A5B47]">Markdowns</span> &amp; Privileges
              </h1>
              <p className="font-inter text-[15px] sm:text-[16px] leading-[1.7] text-[#5C4E47] max-w-2xl mt-5">
                Preferred seasonal pricing on select IGI and GIA-certified lab-grown diamond silhouettes crafted in solid 14K and 18K recycled gold. Limited quantities while pieces remain available.
              </p>
            </div>

            {/* Live Offer Snapshot Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#FDFCFB] border border-[#E5D2B5] p-6 sm:p-7">
                <div className="grid grid-cols-3 divide-x divide-[#EFE5DA]">
                  <div className="pr-4">
                    <p className="font-inter text-[10px] uppercase tracking-[0.16em] text-[#888888] mb-1.5">
                      Available Now
                    </p>
                    <p className="font-cormorant text-[28px] sm:text-[32px] text-[#3A2D27] leading-none">
                      {loading ? "—" : `${summaryStats.count}`}
                    </p>
                    <p className="font-inter text-[11px] text-[#6E6059] mt-1">
                      {summaryStats.count === 1 ? "Curated piece" : "Curated pieces"}
                    </p>
                  </div>

                  <div className="px-4">
                    <p className="font-inter text-[10px] uppercase tracking-[0.16em] text-[#888888] mb-1.5">
                      Savings Up To
                    </p>
                    <p className="font-cormorant text-[28px] sm:text-[32px] text-[#3A2D27] leading-none">
                      {loading ? "—" : `${summaryStats.peakDiscountPct}%`}
                    </p>
                    <p className="font-inter text-[11px] text-[#6E6059] mt-1">
                      {summaryStats.maxSavingsUsd > 0
                        ? `Up to ${formatUSD(summaryStats.maxSavingsUsd)} off`
                        : "Select privileges"}
                    </p>
                  </div>

                  <div className="pl-4">
                    <p className="font-inter text-[10px] uppercase tracking-[0.16em] text-[#888888] mb-1.5">
                      US Shipping
                    </p>
                    <p className="font-cormorant text-[28px] sm:text-[32px] text-[#3A2D27] leading-none">
                      Free
                    </p>
                    <p className="font-inter text-[11px] text-[#6E6059] mt-1">
                      Insured FedEx
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Promo Codes Privilege Strip */}
      {promos.length > 0 && (
        <section className="bg-[#FDFCFB] border-b border-[#EFE5DA]">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-6">
            <div className="flex items-center gap-2 mb-4">
              <Tag className="w-4 h-4 text-[#9A744D]" />
              <span className="font-inter text-[11px] uppercase tracking-[0.18em] text-[#9A744D] font-medium">
                Active Checkout Privileges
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
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#E5D2B5] px-5 py-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center bg-[#3A2D27] text-white font-inter text-[11px] font-medium tracking-[0.12em] uppercase px-2.5 py-1">
                          {promo.discount_percentage}% OFF
                        </span>
                        <p className="font-cormorant text-[22px] text-[#3A2D27] leading-tight">
                          {collectionLabel}
                        </p>
                      </div>
                      <p className="font-inter text-[12px] text-[#6E6059] mt-1">
                        Apply at checkout{expiry ? ` • Valid through ${expiry}` : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 self-start sm:self-center">
                      <button
                        type="button"
                        onClick={() => handleCopyCode(promo.code)}
                        className="inline-flex items-center gap-2 border border-dashed border-[#CFA886] bg-[#F5EFEB] hover:bg-[#EFE5DA] px-3.5 py-2 font-inter text-[12px] font-medium tracking-[0.1em] uppercase text-[#3A2D27] transition-colors"
                        aria-label={`Copy promo code ${promo.code}`}
                      >
                        <span>{promo.code}</span>
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-[#2E7D32]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-[#7A5B47]" />
                        )}
                      </button>

                      <Link
                        href={targetHref}
                        className="inline-flex items-center gap-1 font-inter text-[11px] uppercase tracking-[0.14em] font-medium text-[#3A2D27] hover:text-[#9A744D] transition-colors whitespace-nowrap"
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

      {/* Curated Offers Grid Section */}
      <section className="bg-white py-12 sm:py-16 px-6 sm:px-10 lg:px-14">
        <div className="max-w-[1440px] mx-auto">
          {loading ? (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#EFE5DA] mb-8">
                <div className="h-9 w-56 bg-[#F5EFEB] animate-pulse" />
                <div className="h-9 w-40 bg-[#F5EFEB] animate-pulse" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 min-[901px]:grid-cols-3 min-[1280px]:grid-cols-4 gap-8">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </div>
            </>
          ) : enrichedProducts.length > 0 ? (
            <>
              {/* Filter & Sort Toolbar */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#EFE5DA] mb-9">
                <div className="flex flex-wrap items-center gap-2">
                  {categoryTabs.map((tab) => {
                    const active = selectedCategory === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setSelectedCategory(tab.key)}
                        className={`px-4 py-2 font-inter text-[12px] tracking-[0.08em] uppercase transition-colors border ${
                          active
                            ? "bg-[#3A2D27] text-white border-[#3A2D27]"
                            : "bg-[#FDFCFB] text-[#5C4E47] border-[#E5D2B5] hover:border-[#3A2D27]"
                        }`}
                      >
                        {tab.label}
                        <span
                          className={`ml-1.5 text-[11px] ${
                            active ? "text-[#E5D2B5]" : "text-[#888888]"
                          }`}
                        >
                          ({tab.count})
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <span className="font-inter text-[12px] text-[#6E6059]">
                    Showing {visibleProducts.length} of {enrichedProducts.length} offers
                  </span>

                  <div className="flex items-center gap-2 border border-[#E5D2B5] bg-[#FDFCFB] px-3 py-2">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#7A5B47]" />
                    <label htmlFor="offers-sort" className="sr-only">
                      Sort offers
                    </label>
                    <select
                      id="offers-sort"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-transparent font-inter text-[12px] text-[#3A2D27] focus:outline-none cursor-pointer"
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

              {visibleProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 min-[901px]:grid-cols-3 min-[1280px]:grid-cols-4 gap-8">
                  {visibleProducts.map(({ product }) => (
                    <ProductCard key={product.id} product={product} rate_999={rate999} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-14 border border-[#EFE5DA] bg-[#FDFCFB]">
                  <p className="font-cormorant text-[26px] text-[#3A2D27]">
                    No markdown pieces currently in this category.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    className="mt-4 px-6 py-2.5 bg-[#3A2D27] text-white font-inter text-[11px] uppercase tracking-[0.16em] hover:bg-[#9A744D] transition-colors"
                  >
                    View All Offers
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Empty State when no discounted products exist */
            <div className="max-w-xl mx-auto text-center py-14 px-6 border border-[#E5D2B5] bg-[#FDFCFB]">
              <p className="font-inter text-[11px] uppercase tracking-[0.2em] text-[#9A744D] mb-3">
                Private Releases
              </p>
              <h2 className="font-cormorant text-[34px] text-[#3A2D27] font-normal mb-3">
                Seasonal archive offers are currently between releases.
              </h2>
              <p className="font-inter text-[14px] leading-[1.7] text-[#6E6059] mb-7">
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

              <div className="mt-7 pt-6 border-t border-[#EFE5DA]">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 font-inter text-[12px] uppercase tracking-[0.16em] font-medium text-[#3A2D27] hover:text-[#9A744D] transition-colors"
                >
                  Explore Full Collection <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* US Collector Assurances */}
      <section className="bg-[#F5EFEB] border-y border-[#E5D2B5] py-12 px-6 sm:px-10 lg:px-14">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <ShieldCheck className="w-5 h-5 text-[#7A5B47] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-cormorant text-[22px] text-[#3A2D27] font-normal">
                IGI &amp; GIA Certified
              </h3>
              <p className="font-inter text-[13px] leading-[1.6] text-[#5C4E47] mt-1">
                Every seasonal offer includes full independent diamond grading documentation and laser girdle verification.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Truck className="w-5 h-5 text-[#7A5B47] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-cormorant text-[22px] text-[#3A2D27] font-normal">
                Free US Insured Shipping
              </h3>
              <p className="font-inter text-[13px] leading-[1.6] text-[#5C4E47] mt-1">
                Complimentary tracked FedEx delivery with adult signature protection across all 50 US states.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <RotateCcw className="w-5 h-5 text-[#7A5B47] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-cormorant text-[22px] text-[#3A2D27] font-normal">
                30-Day Easy Returns
              </h3>
              <p className="font-inter text-[13px] leading-[1.6] text-[#5C4E47] mt-1">
                All archive and seasonal markdown purchases retain the same 30-day return privilege as our core collection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Persistent Private Release Alerts Band */}
      <section className="bg-[#3A2D27] text-white py-14 sm:py-16 px-6 sm:px-10 lg:px-14">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-[#CFA886] mb-3">
              <Mail className="w-4 h-4" />
              <span className="font-inter text-[11px] uppercase tracking-[0.2em]">
                Private Release Alerts
              </span>
            </div>
            <h2 className="font-cormorant text-[34px] sm:text-[40px] leading-tight font-normal text-white">
              First access to upcoming seasonal markdowns.
            </h2>
            <p className="font-inter text-[14px] leading-[1.7] text-[#E5D2B5] mt-2 max-w-xl">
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
        className={`p-4 border-l-[3px] border-[#CFA886] font-inter text-[14px] ${
          variant === "dark"
            ? "bg-[#4A3B34] text-[#FDFCFB]"
            : "bg-[#F5EFEB] text-[#3A2D27]"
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
              ? "bg-[#FDFCFB] text-[#3A2D27] border border-transparent focus:border-[#CFA886]"
              : "bg-white text-[#3A2D27] border border-[#D8C7B4] focus:border-[#3A2D27]"
          }`}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className={`px-7 py-3.5 font-inter font-medium text-[12px] tracking-[1.5px] uppercase transition-colors duration-300 whitespace-nowrap disabled:opacity-60 ${
            variant === "dark"
              ? "bg-[#CFA886] text-[#3A2D27] hover:bg-white"
              : "bg-[#3A2D27] text-white hover:bg-[#9A744D]"
          }`}
        >
          {isSubmitting ? "Registering..." : "Notify Me"}
        </button>
      </form>
      {error && (
        <p
          className={`mt-2.5 font-inter text-[12px] ${
            variant === "dark" ? "text-[#F8B4B4]" : "text-[#B91C1C]"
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
    <div className="bg-[#FDFCFB] flex flex-col border-t-[3px] border-t-transparent overflow-hidden h-full animate-pulse">
      <div className="aspect-square w-full bg-[#F5EFEB]" />
      <div className="p-6 flex flex-col flex-grow space-y-4 pb-16">
        <div className="h-[10px] w-20 bg-[#F5EFEB] rounded" />
        <div className="h-5 w-5/6 bg-[#F5EFEB] rounded" />
        <div className="mt-auto space-y-2">
          <div className="h-[18px] w-24 bg-[#F5EFEB] rounded" />
          <div className="h-[14px] w-16 bg-[#F5EFEB] rounded" />
        </div>
      </div>
    </div>
  );
}
