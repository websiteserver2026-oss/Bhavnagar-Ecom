"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  Minus,
  ShieldCheck,
  Truck,
  Heart,
  Trash2,
  ArrowRight,
  ShoppingBag,
  Award,
  RotateCcw,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/shop/ProductCard";
import { useCart } from "@/lib/CartContext";
import { supabase, mapSupabaseProduct } from "@/lib/supabase";
import { calculateProductPrice, formatUSD } from "@/lib/priceUtils";

const DISCOVERY_SHORTCUTS = [
  { label: "Engagement Rings", href: "/shop?category=rings" },
  { label: "Diamond Studs", href: "/shop?category=earrings" },
  { label: "Tennis Bracelets", href: "/shop?category=bracelets" },
  { label: "Necklaces & Pendants", href: "/shop?category=necklaces" },
];

const US_CARD_BADGES = ["VISA", "MASTERCARD", "AMEX", "DISCOVER"];

export default function CartPage() {
  const { items, totalCount, updateQuantity, removeFromCart, clearBuyNowItem } = useCart();
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [rate999, setRate999] = useState(null);
  const [catalogProducts, setCatalogProducts] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [savedNotice, setSavedNotice] = useState("");

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      document.title = "Shopping Bag | Blush & Brilliance";
    }

    const syncWishlistIds = () => {
      try {
        const raw = localStorage.getItem("ira-wishlist");
        const parsed = raw ? JSON.parse(raw) : [];
        setWishlistIds(Array.isArray(parsed) ? parsed.map(String) : []);
      } catch {
        setWishlistIds([]);
      }
    };

    syncWishlistIds();
    window.addEventListener("wishlist-updated", syncWishlistIds);

    async function loadSupportingData() {
      try {
        const [rateRes, productsRes] = await Promise.all([
          supabase.from("gold_rates").select("rate_999").eq("id", 1).maybeSingle(),
          supabase
            .from("products")
            .select("*")
            .eq("is_active", true)
            .order("is_featured", { ascending: false })
            .order("created_at", { ascending: false })
            .limit(12),
        ]);

        if (!rateRes.error && rateRes.data) {
          setRate999(rateRes.data.rate_999);
        }
        if (!productsRes.error && productsRes.data) {
          setCatalogProducts(productsRes.data.map(mapSupabaseProduct));
        }
      } catch (err) {
        console.error("Failed to fetch cart supporting data:", err);
      }
    }

    loadSupportingData();
    return () => {
      window.removeEventListener("wishlist-updated", syncWishlistIds);
    };
  }, []);

  const handleCheckoutClick = async (e) => {
    e.preventDefault();
    clearBuyNowItem();

    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session) {
      router.push("/checkout");
    } else {
      router.push(`/account/login?redirect=${encodeURIComponent("/checkout")}`);
    }
  };

  const handleSaveForLater = (item) => {
    try {
      if (typeof window !== "undefined") {
        const raw = localStorage.getItem("ira-wishlist");
        const list = raw ? JSON.parse(raw) : [];
        const nextList = Array.isArray(list) ? [...list] : [];
        const idStr = String(item.id);
        if (!nextList.some((x) => String(x) === idStr)) {
          nextList.push(item.id);
          localStorage.setItem("ira-wishlist", JSON.stringify(nextList));
          window.dispatchEvent(new Event("wishlist-updated"));
        }
      }
      removeFromCart(item.productId);
      setSavedNotice(`Saved "${item.name}" to your Saved Edit.`);
      setTimeout(() => setSavedNotice(""), 4000);
    } catch (err) {
      console.error("Failed to move item to wishlist:", err);
    }
  };

  const cartItemsWithPrice = items.map((item) => {
    const calculated = calculateProductPrice(item, rate999);
    return {
      ...item,
      livePriceVal: calculated.priceVal,
      livePriceStr: calculated.price,
    };
  });

  const subtotal = cartItemsWithPrice.reduce(
    (sum, item) => sum + item.livePriceVal * item.quantity,
    0
  );

  // Build 4 smart shelf items: prioritize saved wishlist items not already in bag, then featured catalog pieces
  const { shelfTitle, shelfEyebrow, shelfItems } = useMemo(() => {
    const inCartProductIds = new Set(items.map((i) => String(i.id)));
    const savedOutsideBag = catalogProducts.filter(
      (p) => wishlistIds.includes(String(p.id)) && !inCartProductIds.has(String(p.id))
    );

    if (savedOutsideBag.length > 0 && items.length > 0) {
      const fill = catalogProducts.filter(
        (p) =>
          !inCartProductIds.has(String(p.id)) &&
          !savedOutsideBag.some((s) => String(s.id) === String(p.id))
      );
      return {
        shelfEyebrow: "Saved Edit",
        shelfTitle: "From Your Saved Wishlist",
        shelfItems: [...savedOutsideBag, ...fill].slice(0, 4),
      };
    }

    const available = catalogProducts.filter((p) => !inCartProductIds.has(String(p.id)));
    return {
      shelfEyebrow: items.length === 0 ? "Curated Signatures" : "Complete Your Stack",
      shelfTitle:
        items.length === 0
          ? "Signature Pieces Ready to Explore"
          : "Pairs Effortlessly With Your Selection",
      shelfItems: available.slice(0, 4),
    };
  }, [catalogProducts, items, wishlistIds]);

  if (!mounted) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#3A2D27]">
        <Navbar />
        <main className="flex-grow py-20 px-4 max-w-[1280px] mx-auto w-full flex flex-col items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-t-[#CFA886] border-r-transparent border-b-transparent border-l-transparent animate-spin" />
          <p className="text-[12px] font-inter text-[#3A2D27]/60 tracking-[1.8px] uppercase mt-4">
            Loading Shopping Bag...
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#3A2D27]">
      <Navbar />

      <main className="flex-grow">
        {/* 1. Editorial Bag Masthead + 3-Step US Checkout Tracker */}
        <section className="w-full bg-[#F5EFEB] border-b border-[#E8DFD8] py-10 md:py-14 px-6 sm:px-10 lg:px-12">
          <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 mb-2.5">
                <ShoppingBag className="w-3.5 h-3.5 text-[#9E7652]" />
                <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652]">
                  Blush &amp; Brilliance &bull; Shopping Bag
                </span>
              </div>
              <h1 className="font-cormorant font-normal text-[38px] sm:text-[48px] text-[#3A2D27] leading-[1.08]">
                Your Shopping Bag
              </h1>
              <p className="font-inter font-light text-[14px] text-[#3A2D27]/75 mt-1.5">
                {items.length > 0
                  ? `${totalCount} ${totalCount === 1 ? "piece" : "pieces"} reserved — crafted to order with complimentary insured US delivery.`
                  : "Handcrafted to order in 14K & 18K solid gold with IGI-certified lab-grown diamonds."}
              </p>
            </div>

            {/* 3-Step Checkout Journey Indicator */}
            <div
              className="inline-flex flex-wrap items-center gap-3 sm:gap-4 bg-[#FDFCFB] border border-[#E8DFD8] rounded-[6px] px-5 py-3 self-start lg:self-auto"
              aria-label="Checkout progress"
            >
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#3A2D27] text-[#FDFCFB] font-inter text-[10px] font-semibold flex items-center justify-center">
                  1
                </span>
                <span className="font-inter text-[11px] font-semibold uppercase tracking-[1.2px] text-[#3A2D27]">
                  Bag
                </span>
              </div>
              <span className="w-4 h-[1px] bg-[#E8DFD8]" aria-hidden="true" />
              <div className="flex items-center gap-2 opacity-50">
                <span className="w-5 h-5 rounded-full border border-[#3A2D27]/35 text-[#3A2D27] font-inter text-[10px] flex items-center justify-center">
                  2
                </span>
                <span className="font-inter text-[11px] uppercase tracking-[1.2px] text-[#3A2D27]">
                  Delivery
                </span>
              </div>
              <span className="w-4 h-[1px] bg-[#E8DFD8]" aria-hidden="true" />
              <div className="flex items-center gap-2 opacity-50">
                <span className="w-5 h-5 rounded-full border border-[#3A2D27]/35 text-[#3A2D27] font-inter text-[10px] flex items-center justify-center">
                  3
                </span>
                <span className="font-inter text-[11px] uppercase tracking-[1.2px] text-[#3A2D27]">
                  Payment
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Bag Content */}
        <section className="py-12 md:py-16 px-6 sm:px-10 lg:px-12 bg-[#FDFCFB]">
          <div className="max-w-[1280px] mx-auto w-full">
            {savedNotice ? (
              <div className="mb-8 bg-[#F5EFEB] border border-[#CFA886] rounded-[6px] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <span className="font-inter text-[13px] text-[#3A2D27]">
                  {savedNotice}
                </span>
                <Link
                  href="/wishlist"
                  className="font-inter text-[11px] font-semibold uppercase tracking-[1.4px] text-[#9E7652] hover:underline"
                >
                  View Saved Edit &rarr;
                </Link>
              </div>
            ) : null}

            {items.length === 0 ? (
              /* Empty Bag State */
              <div className="bg-[#F5EFEB]/70 border border-[#E8DFD8] rounded-[8px] py-12 px-6 text-center max-w-2xl mx-auto">
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[#FDFCFB] border border-[#CFA886]/50 flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-[#9E7652] stroke-[1.5]" />
                </div>
                <h2 className="font-cormorant text-[32px] sm:text-[36px] text-[#3A2D27] font-normal mb-2">
                  Your Shopping Bag Is Empty
                </h2>
                <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#3A2D27]/75 max-w-md mx-auto mb-7">
                  Explore IGI-certified engagement rings, diamond studs, and solid 14K gold bracelets—or jump back to your Saved Edit.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 mb-7">
                  <Link
                    href="/shop"
                    className="inline-flex items-center justify-center bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[11px] tracking-[1.8px] uppercase px-7 py-4 rounded-[2px] transition-colors"
                  >
                    Explore Fine Jewelry
                  </Link>
                  <Link
                    href="/wishlist"
                    className="inline-flex items-center justify-center gap-2 border border-[#3A2D27] text-[#3A2D27] hover:bg-[#3A2D27] hover:text-[#FDFCFB] font-inter font-medium text-[11px] tracking-[1.8px] uppercase px-7 py-4 rounded-[2px] transition-colors"
                  >
                    <Heart className="w-3.5 h-3.5" />
                    Open Saved Edit
                  </Link>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 pt-5 border-t border-[#E8DFD8]">
                  {DISCOVERY_SHORTCUTS.map((sc) => (
                    <Link
                      key={sc.href}
                      href={sc.href}
                      className="px-3.5 py-1.5 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.1px] text-[#3A2D27] transition-colors"
                    >
                      {sc.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              /* Populated Bag Split Layout */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Left Column: Detailed Line Items (7 cols) */}
                <div className="lg:col-span-7 divide-y divide-[#E8DFD8] border-t border-b border-[#E8DFD8]">
                  {cartItemsWithPrice.map((item) => {
                    const specs = [
                      {
                        label: "US Size",
                        value: item.selectedSize ? `Size ${item.selectedSize}` : null,
                      },
                      { label: "Metal", value: item.selectedColour },
                      { label: "Karat", value: item.karat },
                      {
                        label: "Cut",
                        value: item.selectedShape
                          ? item.selectedShape.charAt(0).toUpperCase() +
                            item.selectedShape.slice(1)
                          : null,
                      },
                      { label: "Diamond", value: item.selectedDiamondWeight },
                    ].filter((s) => s.value);

                    return (
                      <div
                        key={item.productId}
                        className="py-6 sm:py-7 flex flex-col sm:flex-row gap-5 sm:gap-6"
                      >
                        {/* Thumbnail */}
                        <Link
                          href={`/shop/${item.slug}`}
                          className="w-[100px] h-[100px] sm:w-[116px] sm:h-[116px] shrink-0 rounded-[4px] border border-[#E8DFD8] overflow-hidden bg-[#F5EFEB]"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </Link>

                        {/* Item Details & Controls */}
                        <div className="flex-grow min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-4">
                              <div className="min-w-0">
                                {item.category ? (
                                  <span className="block font-inter text-[10px] uppercase tracking-[1.6px] text-[#9E7652] mb-1">
                                    {item.category}
                                  </span>
                                ) : null}
                                <h2 className="font-cormorant text-[22px] sm:text-[24px] text-[#3A2D27] leading-snug">
                                  <Link
                                    href={`/shop/${item.slug}`}
                                    className="hover:text-[#9E7652] transition-colors"
                                  >
                                    {item.name}
                                  </Link>
                                </h2>
                              </div>

                              <span className="font-inter font-semibold text-[16px] text-[#3A2D27] shrink-0">
                                {formatUSD(item.livePriceVal * item.quantity)}
                              </span>
                            </div>

                            {/* Always-Visible Spec Badges */}
                            {specs.length > 0 && (
                              <div className="flex flex-wrap gap-2 mt-3">
                                {specs.map((spec) => (
                                  <span
                                    key={spec.label}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] bg-[#F5EFEB] border border-[#E8DFD8] font-inter text-[11px] text-[#3A2D27]"
                                  >
                                    <span className="text-[#3A2D27]/55 uppercase tracking-[0.8px] text-[10px]">
                                      {spec.label}:
                                    </span>
                                    <span className="font-medium">{spec.value}</span>
                                  </span>
                                ))}
                              </div>
                            )}

                            {/* Personalization Callout */}
                            {item.hasEngraving && item.hasEngraving !== "No" && (
                              <div className="mt-3 inline-block bg-[#F5EFEB] border-l-2 border-[#CFA886] px-3 py-2 rounded-r-[4px]">
                                <span className="block font-inter text-[10px] uppercase tracking-[1.4px] text-[#9E7652] font-semibold">
                                  Custom Engraving ({item.engravingFont || "Standard"})
                                </span>
                                <span className="font-cormorant italic text-[16px] text-[#3A2D27]">
                                  &ldquo;{item.engravingText}&rdquo;
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Quantity + Save for Later / Remove Row */}
                          <div className="flex flex-wrap items-center justify-between gap-4 mt-5 pt-4 border-t border-[#E8DFD8]/60">
                            <div className="inline-flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.productId, item.quantity - 1)
                                }
                                disabled={item.quantity <= 1}
                                className="w-8 h-8 rounded-full border border-[#E8DFD8] bg-[#FDFCFB] flex items-center justify-center text-[#3A2D27] hover:border-[#3A2D27] transition-colors disabled:opacity-35"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-inter font-medium text-[13px] text-[#3A2D27] w-5 text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.productId, item.quantity + 1)
                                }
                                className="w-8 h-8 rounded-full border border-[#E8DFD8] bg-[#FDFCFB] flex items-center justify-center text-[#3A2D27] hover:border-[#3A2D27] transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <div className="flex items-center gap-5">
                              <button
                                type="button"
                                onClick={() => handleSaveForLater(item)}
                                className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.2px] text-[#3A2D27]/75 hover:text-[#9E7652] transition-colors"
                              >
                                <Heart className="w-3.5 h-3.5" />
                                Save for Later
                              </button>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.productId)}
                                className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.2px] text-[#3A2D27]/55 hover:text-[#9E3B2B] transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Right Column: Sticky Order Summary (5 cols) */}
                <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-[#F5EFEB] border border-[#E8DFD8] rounded-[8px] p-7 sm:p-8 shadow-[0_8px_28px_rgba(58,45,39,0.04)]">
                  <h2 className="font-inter font-semibold text-[11px] tracking-[2px] uppercase text-[#3A2D27] pb-4 border-b border-[#E8DFD8]">
                    Order Summary
                  </h2>

                  <div className="divide-y divide-[#E8DFD8] text-[14px] font-inter">
                    <div className="flex justify-between items-center py-3.5">
                      <span className="font-light text-[#3A2D27]/80">
                        Subtotal ({totalCount} {totalCount === 1 ? "item" : "items"})
                      </span>
                      <span className="font-medium text-[#3A2D27]">
                        {formatUSD(subtotal)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-3.5">
                      <span className="font-light text-[#3A2D27]/80">
                        Insured FedEx® US Delivery
                      </span>
                      <span className="font-semibold text-[#9E7652] uppercase text-[12px] tracking-[1px]">
                        Free
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-3.5">
                      <span className="font-light text-[#3A2D27]/80">
                        Velvet Box &amp; IGI Dossier
                      </span>
                      <span className="font-semibold text-[#9E7652] uppercase text-[12px] tracking-[1px]">
                        Included
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-3.5">
                      <span className="font-light text-[#3A2D27]/80">
                        Promo Code &amp; US Tax
                      </span>
                      <span className="font-light text-[#3A2D27]/60 text-[12px]">
                        Applied at next step
                      </span>
                    </div>
                  </div>

                  {/* Estimated Total */}
                  <div className="pt-5 pb-2 border-t border-[#3A2D27]/15 flex items-baseline justify-between">
                    <span className="font-cormorant text-[24px] text-[#3A2D27]">
                      Estimated Total
                    </span>
                    <span className="font-inter font-bold text-[22px] text-[#3A2D27]">
                      {formatUSD(subtotal)}
                    </span>
                  </div>
                  <p className="font-inter font-light text-[11px] text-[#3A2D27]/60 text-right mb-6">
                    All prices listed in USD
                  </p>

                  {/* Checkout CTA */}
                  <button
                    type="button"
                    onClick={handleCheckoutClick}
                    className="w-full py-4 bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[12px] tracking-[2px] uppercase rounded-[2px] transition-colors flex items-center justify-center gap-2 mb-3"
                  >
                    Proceed to Checkout
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <Link
                    href="/shop"
                    className="block w-full text-center py-2.5 font-inter text-[11px] uppercase tracking-[1.6px] text-[#3A2D27]/75 hover:text-[#3A2D27] transition-colors mb-6"
                  >
                    Continue Shopping
                  </Link>

                  {/* US Assurance & Card Badges */}
                  <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[6px] p-4 space-y-2.5 text-[12px] font-inter font-light text-[#3A2D27]/80">
                    <div className="flex items-center gap-2.5">
                      <Truck className="w-4 h-4 text-[#9E7652] shrink-0" />
                      <span>Signature-required insured FedEx® US shipping</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <RotateCcw className="w-4 h-4 text-[#9E7652] shrink-0" />
                      <span>Complimentary 30-day returns &amp; 1st-year resizing</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Award className="w-4 h-4 text-[#9E7652] shrink-0" />
                      <span>Certified IGI/GIA diamonds &amp; 14K/18K hallmarked gold</span>
                    </div>
                    <div className="pt-2.5 mt-2 border-t border-[#E8DFD8] flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] uppercase tracking-[1.2px] text-[#3A2D27]/50">
                        Accepted Payment
                      </span>
                      <div className="flex items-center gap-1.5">
                        {US_CARD_BADGES.map((b) => (
                          <span
                            key={b}
                            className="px-2 py-0.5 rounded-[2px] border border-[#E8DFD8] bg-[#F5EFEB] font-inter text-[9px] font-semibold tracking-[0.8px] text-[#3A2D27]/75"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            )}

            {/* 3. Live Product Recommendation / Saved Edit Shelf */}
            {shelfItems.length > 0 && (
              <div className="mt-20 pt-14 border-t border-[#E8DFD8]">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                  <div>
                    <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2">
                      {shelfEyebrow}
                    </span>
                    <h2 className="font-cormorant font-normal text-[30px] sm:text-[36px] text-[#3A2D27] leading-tight">
                      {shelfTitle}
                    </h2>
                  </div>
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-1.5 font-inter font-medium text-[11px] uppercase tracking-[1.6px] text-[#3A2D27] hover:text-[#9E7652] transition-colors"
                  >
                    Browse Full Collection
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
                  {shelfItems.map((product) => (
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
        </section>

        {/* 4. Custom & Concierge Support Strip */}
        <section className="w-full bg-[#F5EFEB] border-t border-[#E8DFD8] py-12 px-6 sm:px-10 lg:px-12">
          <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-3.5">
              <ShieldCheck className="w-5 h-5 text-[#9E7652] shrink-0 mt-0.5" />
              <div>
                <p className="font-cormorant text-[24px] text-[#3A2D27] leading-snug">
                  Questions on sizing, custom carat, or delivery timing?
                </p>
                <p className="font-inter font-light text-[13px] text-[#3A2D27]/75 mt-0.5">
                  Our Concierge Desk replies within 24 hours across all US time zones.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/size-guide"
                className="px-5 py-3 border border-[#3A2D27] text-[#3A2D27] hover:bg-[#3A2D27] hover:text-[#FDFCFB] font-inter font-medium text-[11px] uppercase tracking-[1.6px] rounded-[2px] transition-colors"
              >
                US Size Guide
              </Link>
              <Link
                href="/contact"
                className="px-5 py-3 bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[11px] uppercase tracking-[1.6px] rounded-[2px] transition-colors"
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
