"use client";

import { useState, useEffect, useMemo } from "react";
import { Heart } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/CartContext";
import { supabase } from "@/lib/supabase";
import { calculateProductPrice, formatUSD } from "@/lib/priceUtils";

const DEFAULT_METAL_SWATCHES = {
  "white gold": "#E5E7EB",
  "14k white gold": "#E5E7EB",
  "yellow gold": "#E6CA97",
  "14k yellow gold": "#E6CA97",
  gold: "#E6CA97",
  "rose gold": "#E8B4A8",
  "14k rose gold": "#E8B4A8",
  platinum: "#D1D5DB",
  silver: "#E2E8F0",
};

function resolveSwatchHex(name, customHex) {
  if (customHex) return customHex;
  const key = String(name || "").toLowerCase().trim();
  return DEFAULT_METAL_SWATCHES[key] || "#E6CA97";
}

export default function ProductCard({ product, rate_999, compact = false }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const router = useRouter();
  const { addToCart } = useCart();

  const [rating, setRating] = useState({ avg: 0, count: 0 });

  // Build normalized metal swatch list from colour_variants or colour_options
  const metalSwatches = useMemo(() => {
    if (!product) return [];

    if (Array.isArray(product.colour_variants) && product.colour_variants.length > 0) {
      return product.colour_variants
        .filter((v) => v?.colour)
        .map((v) => {
          const directImg = Array.isArray(v.images) ? v.images.find((u) => u && u.trim() !== "") : null;
          const shapeImg =
            !directImg && Array.isArray(v.shapes)
              ? v.shapes.flatMap((s) => s?.images || []).find((u) => u && u.trim() !== "")
              : null;
          return {
            name: v.colour,
            hex: resolveSwatchHex(v.colour, v.swatch_hex),
            image: directImg || shapeImg || null,
          };
        });
    }

    if (Array.isArray(product.colour_options) && product.colour_options.length > 0) {
      return product.colour_options.map((col) => ({
        name: col,
        hex: resolveSwatchHex(col, product.colour_swatches?.[col]),
        image: null,
      }));
    }

    // Fallback default US trio display if product doesn't define colours yet
    const fallbackLabel = product.metalType || product.metal_type || "White Gold";
    return [
      {
        name: fallbackLabel,
        hex: resolveSwatchHex(fallbackLabel),
        image: null,
      },
    ];
  }, [product]);

  const [activeMetal, setActiveMetal] = useState(null);

  useEffect(() => {
    if (metalSwatches.length > 0) {
      setActiveMetal(metalSwatches[0]);
    }
  }, [metalSwatches]);

  useEffect(() => {
    if (!product?.id) return;
    async function fetchRating() {
      try {
        const { data, error } = await supabase
          .from("reviews")
          .select("rating")
          .eq("product_id", product.id)
          .eq("is_approved", true);
        if (!error && data && data.length > 0) {
          const avg = data.reduce((sum, r) => sum + r.rating, 0) / data.length;
          setRating({ avg: avg.toFixed(1), count: data.length });
        }
      } catch (err) {
        console.error("[ProductCard] rating fetch error:", err);
      }
    }
    fetchRating();
  }, [product?.id]);

  const { priceVal: calculatedPriceVal, price: calculatedPrice, hasLivePrice } = calculateProductPrice(
    product,
    rate_999
  );
  const displayPriceVal = calculatedPriceVal;
  const displayPrice = calculatedPrice;

  const isOnSale = product?.comparePriceVal && product?.comparePriceVal > displayPriceVal;
  const isOutOfStock = (product?.stock_quantity ?? product?.stock ?? 0) === 0;

  useEffect(() => {
    if (!product) return;

    const checkWishlist = () => {
      try {
        if (typeof window !== "undefined") {
          const stored = localStorage.getItem("ira-wishlist");
          if (stored) {
            const list = JSON.parse(stored);
            if (Array.isArray(list)) {
              setIsWishlisted(list.some((id) => String(id) === String(product.id)));
              return;
            }
          }
        }
        setIsWishlisted(false);
      } catch (err) {
        console.error("Error reading wishlist from localStorage:", err);
        setIsWishlisted(false);
      }
    };

    checkWishlist();

    if (typeof window !== "undefined") {
      window.addEventListener("wishlist-updated", checkWishlist);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("wishlist-updated", checkWishlist);
      }
    };
  }, [product]);

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product) return;

    try {
      if (typeof window !== "undefined") {
        const stored = localStorage.getItem("ira-wishlist");
        let list = stored ? JSON.parse(stored) : [];
        if (!Array.isArray(list)) list = [];

        const productIdStr = String(product.id);
        const isCurrentlyWishlisted = list.some((id) => String(id) === productIdStr);

        if (isCurrentlyWishlisted) {
          list = list.filter((id) => String(id) !== productIdStr);
        } else {
          list.push(product.id);
        }

        localStorage.setItem("ira-wishlist", JSON.stringify(list));
        setIsWishlisted(!isCurrentlyWishlisted);
        window.dispatchEvent(new Event("wishlist-updated"));
      }
    } catch (err) {
      console.error("Error saving wishlist to localStorage:", err);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.size_options?.[0] || null;
    const chosenColour = activeMetal?.name || product.colour_options?.[0] || null;
    addToCart(product, defaultSize, chosenColour);
  };

  const handleCardClick = () => {
    router.push(`/shop/${product.slug}`);
  };

  if (!product) return null;

  const displayImage = activeMetal?.image || product.image;
  const activeMetalDisplay = activeMetal?.name
    ? `${product.karat ? `${product.karat} ` : ""}${activeMetal.name}`.trim()
    : product.metal;

  return (
    <div
      onClick={handleCardClick}
      className="group bg-[#FDFCFB] border border-[#E8DFD8]/80 rounded-sm relative flex flex-col transition-all duration-300 hover:border-[#CFA886] hover:shadow-[0_15px_35px_rgba(58,45,39,0.07)] overflow-hidden h-full cursor-pointer"
    >
      {/* Image Container */}
      <div
        className={`w-full overflow-hidden relative bg-[#F5EFEB] ${
          compact ? "aspect-[5/4]" : "aspect-square"
        }`}
      >
        {isOutOfStock ? (
          <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-10 bg-[#3A2D27] text-[#FDFCFB] px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-inter font-medium tracking-[1.2px] sm:tracking-[1.5px] uppercase">
            OUT OF STOCK
          </div>
        ) : isOnSale ? (
          <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-10 bg-[#CFA886] text-[#211814] px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-inter font-semibold tracking-[1.2px] sm:tracking-[1.5px] uppercase">
            LIMITED OFFER
          </div>
        ) : null}

        {/* Wishlist Heart Icon */}
        <button
          onClick={toggleWishlist}
          className={`absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-10 p-2 sm:p-2.5 rounded-full shadow-sm transition-all duration-300 hover:scale-105 active:scale-95 ${
            isWishlisted
              ? "bg-[#CFA886] hover:bg-[#CFA886]/90 text-[#3A2D27]"
              : "bg-[#FDFCFB]/90 backdrop-blur-sm hover:bg-[#FDFCFB] text-[#3A2D27]"
          }`}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-4 h-4 sm:w-[18px] sm:h-[18px] transition-colors duration-300 ${
              isWishlisted ? "fill-[#3A2D27] stroke-[#3A2D27]" : "stroke-[#3A2D27] fill-none"
            }`}
          />
        </button>

        <Link href={`/shop/${product.slug}`} className="block w-full h-full">
          <img
            src={displayImage}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-[450ms] ease-out group-hover:scale-[1.04]"
            loading="lazy"
          />
        </Link>
      </div>

      {/* Product Details */}
      <div
        className={`flex flex-col flex-grow relative min-w-0 ${
          compact ? "p-3.5 sm:p-4 pb-4 lg:pb-14" : "p-3.5 sm:p-5 lg:p-6 pb-4 lg:pb-16"
        }`}
      >
        <span className="font-inter font-medium text-[9.5px] sm:text-[10px] tracking-[1.5px] uppercase text-[#CFA886] mb-1 sm:mb-1.5 block">
          {product.category}
        </span>

        <h3 className="font-cormorant font-medium text-[17px] sm:text-[19px] lg:text-[20px] text-[#3A2D27] leading-snug mb-2 hover:text-[#CFA886] transition-colors duration-300 line-clamp-2">
          <Link href={`/shop/${product.slug}`}>{product.name}</Link>
        </h3>

        {rating.count > 0 && (
          <div className="flex items-center gap-1.5 mb-2">
            <span className="text-[#CFA886] text-[11px] sm:text-[12px] tracking-wider">
              {"★".repeat(Math.round(rating.avg))}
              {"☆".repeat(5 - Math.round(rating.avg))}
            </span>
            <span className="text-[11px] text-[#888]">({rating.count})</span>
          </div>
        )}

        {/* Interactive Metal Swatches (Grown Brilliance style) */}
        {metalSwatches.length > 0 && (
          <div className="flex items-center gap-1.5 sm:gap-2 mb-3 flex-wrap" onClick={(e) => e.stopPropagation()}>
            {metalSwatches.map((swatch) => {
              const isSelected = activeMetal?.name === swatch.name;
              return (
                <button
                  key={swatch.name}
                  type="button"
                  title={swatch.name}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setActiveMetal(swatch);
                  }}
                  aria-label={`Select ${swatch.name}`}
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full transition-all duration-200 border shrink-0 ${
                    isSelected
                      ? "ring-2 ring-offset-2 ring-[#3A2D27] border-[#3A2D27]/40 scale-105"
                      : "border-[#3A2D27]/25 hover:scale-110"
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              );
            })}
            <span className="text-[10.5px] sm:text-[11px] font-inter font-light text-[#3A2D27]/70 ml-0.5 capitalize truncate max-w-[110px] sm:max-w-none">
              {activeMetalDisplay}
            </span>
          </div>
        )}

        {/* Price */}
        <div className="mt-auto space-y-1">
          {isOnSale ? (
            <div className="space-y-0.5 sm:space-y-1">
              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <span className="font-inter font-semibold text-[15px] sm:text-[16px] text-[#3A2D27]">
                  {displayPrice}
                </span>
                <span className="font-inter line-through text-[12.5px] sm:text-[14px] text-[#888888]">
                  {formatUSD(product.comparePriceVal)}
                </span>
              </div>
              {hasLivePrice && Number(product.gst_percentage) > 0 && (
                <p className="text-[11px] text-[#888888] font-light -mt-1">Incl. Tax</p>
              )}
              <p className="font-inter font-normal text-[11px] sm:text-[12px] text-[#CFA886]">
                Save {formatUSD(product.comparePriceVal - displayPriceVal)}
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              <p className="font-inter font-semibold text-[15px] sm:text-[16px] text-[#3A2D27]">
                {displayPrice}
              </p>
              {hasLivePrice && Number(product.gst_percentage) > 0 && (
                <p className="text-[11px] text-[#888888] font-light">Incl. Tax</p>
              )}
            </div>
          )}
        </div>

        {/* Slide-in Quick Add Button (Desktop hover) */}
        <div className="hidden lg:block absolute bottom-0 left-0 w-full overflow-hidden transition-all duration-300 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 h-[48px]">
          <button
            onClick={
              isOutOfStock
                ? (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }
                : handleAddToCart
            }
            disabled={isOutOfStock}
            className={`w-full h-full font-inter font-medium text-[11px] tracking-[1.8px] uppercase transition-colors duration-300 ${
              isOutOfStock
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#CFA886] hover:text-[#211814]"
            }`}
          >
            {isOutOfStock ? "Out of Stock" : "Add to Bag"}
          </button>
        </div>
      </div>
    </div>
  );
}
