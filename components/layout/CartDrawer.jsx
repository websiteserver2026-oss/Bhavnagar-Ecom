"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X, Plus, Minus, ShoppingBag, Truck, ShieldCheck, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/CartContext";
import { supabase } from "@/lib/supabase";
import { calculateProductPrice, formatUSD } from "@/lib/priceUtils";

export default function CartDrawer() {
  const {
    items,
    totalCount,
    goldRate,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearBuyNowItem,
  } = useCart();
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isCartOpen) closeCart();
    };
    if (isCartOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const itemsWithPrices = items.map((item) => {
    const calculated = calculateProductPrice(item, goldRate);
    return {
      ...item,
      livePriceVal: calculated.priceVal,
    };
  });

  const subtotal = itemsWithPrices.reduce(
    (sum, item) => sum + item.livePriceVal * item.quantity,
    0
  );

  const handleProceedToCheckout = async () => {
    clearBuyNowItem();
    closeCart();
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session) {
      router.push("/checkout");
    } else {
      router.push(`/account/login?redirect=${encodeURIComponent("/checkout")}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#3A2D27]/45 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Slide-out Drawer Panel */}
      <aside
        className="relative z-10 w-full max-w-[430px] h-dvh bg-[#FDFCFB] border-l border-[#E8DFD8] shadow-2xl flex flex-col justify-between"
        aria-label="Shopping Bag"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E8DFD8] flex items-center justify-between bg-[#FDFCFB]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-[18px] h-[18px] text-[#3A2D27] stroke-[1.5]" />
            <h2 className="font-serif text-[22px] text-[#3A2D27] font-normal tracking-wide">
              Your Bag{" "}
              <span className="font-inter text-[12px] text-[#3A2D27]/60 font-normal">
                ({totalCount})
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-1.5 text-[#3A2D27]/70 hover:text-[#3A2D27] transition-colors"
            aria-label="Close bag"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Complimentary Shipping Trust Strip */}
        <div className="bg-[#E8DFD8]/75 px-6 py-2.5 border-b border-[#E8DFD8] flex items-center justify-center gap-2 text-[11px] font-inter font-medium text-[#3A2D27]">
          <Truck className="w-3.5 h-3.5 text-[#3A2D27] stroke-[1.6]" />
          <span>Complimentary Insured FedEx® US Shipping &amp; Gift Box</span>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#E8DFD8] custom-scrollbar">
          {itemsWithPrices.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-14 h-14 rounded-full bg-[#F5EFEB] border border-[#E8DFD8] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#CFA886] stroke-[1.5]" />
              </div>
              <p className="font-serif text-[22px] text-[#3A2D27] mb-2">Your bag is empty</p>
              <p className="font-inter text-[13px] font-light text-[#3A2D27]/70 mb-6 max-w-[260px]">
                Discover IGI &amp; GIA certified lab-grown diamond jewelry crafted for everyday moments.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="px-7 py-3.5 bg-[#3A2D27] text-[#FDFCFB] font-inter text-[11px] font-medium uppercase tracking-[2px] hover:bg-[#CFA886] hover:text-[#211814] transition-colors"
              >
                Explore Fine Jewelry
              </Link>
            </div>
          ) : (
            itemsWithPrices.map((item) => {
              const details = [
                item.karat,
                item.selectedColour,
                item.selectedShape
                  ? item.selectedShape.charAt(0).toUpperCase() + item.selectedShape.slice(1)
                  : null,
                item.selectedDiamondWeight,
                item.selectedSize ? `US ${item.selectedSize}` : null,
              ].filter(Boolean);

              return (
                <div key={item.productId} className="py-5 flex gap-4 relative">
                  <Link
                    href={`/shop/${item.slug}`}
                    onClick={closeCart}
                    className="w-20 h-20 flex-shrink-0 bg-[#F5EFEB] border border-[#E8DFD8] overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 pr-6 flex flex-col justify-between">
                    <div>
                      <Link
                        href={`/shop/${item.slug}`}
                        onClick={closeCart}
                        className="font-inter font-medium text-[13.5px] text-[#3A2D27] hover:text-[#CFA886] transition-colors line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      {details.length > 0 && (
                        <p className="font-inter text-[11px] text-[#3A2D27]/65 mt-1 leading-snug">
                          {details.join(" • ")}
                        </p>
                      )}
                      {item.hasEngraving && item.engravingText && (
                        <p className="font-inter text-[11px] text-[#92400E] bg-[#FFFBEB] border border-[#FDE68A] px-2 py-0.5 rounded inline-block mt-1.5">
                          Engraved: &ldquo;{item.engravingText}&rdquo;
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2.5 border border-[#E8DFD8] bg-[#FDFCFB] px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="text-[#3A2D27] hover:text-[#CFA886] disabled:opacity-30"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-inter text-[12px] font-medium w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="text-[#3A2D27] hover:text-[#CFA886]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-inter font-semibold text-[14px] text-[#3A2D27]">
                        {formatUSD(item.livePriceVal * item.quantity)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId)}
                    className="absolute top-5 right-0 p-1 text-[#3A2D27]/45 hover:text-[#3A2D27] transition-colors"
                    aria-label="Remove item"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary & CTAs */}
        {itemsWithPrices.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E8DFD8] bg-[#F5EFEB]/70 space-y-4">
            <div className="space-y-1.5 font-inter">
              <div className="flex justify-between items-center text-[13px] text-[#3A2D27]/80">
                <span>Insured FedEx® US Delivery</span>
                <span className="font-semibold text-[#CFA886]">FREE</span>
              </div>
              <div className="flex justify-between items-baseline pt-1">
                <span className="text-[15px] font-medium text-[#3A2D27]">Estimated Subtotal</span>
                <span className="text-[20px] font-semibold text-[#3A2D27]">
                  {formatUSD(subtotal)}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleProceedToCheckout}
                className="w-full h-12 bg-[#3A2D27] text-[#FDFCFB] font-inter font-medium text-[11px] uppercase tracking-[2px] flex items-center justify-center gap-2 hover:bg-[#CFA886] hover:text-[#211814] transition-colors shadow-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <Link
                href="/cart"
                onClick={closeCart}
                className="w-full h-10 bg-[#FDFCFB] border border-[#3A2D27]/30 text-[#3A2D27] font-inter font-medium text-[11px] uppercase tracking-[1.8px] flex items-center justify-center hover:border-[#3A2D27] transition-colors"
              >
                View Full Bag
              </Link>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[11px] font-inter text-[#3A2D27]/65">
              <ShieldCheck className="w-3.5 h-3.5 text-[#CFA886]" />
              <span>30-Day Free Returns &amp; Lifetime Warranty</span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
