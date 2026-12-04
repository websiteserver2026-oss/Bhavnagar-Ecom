"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { X } from "lucide-react";

function getSafeBannerCollectionLabel(rawName) {
  const name = String(rawName || "").trim();
  if (!name) return "";
  if (/promise/i.test(name)) return "the Curated Gifting Edit";
  return `the ${name} Collection`;
}

const DEFAULT_TRUST_SLIDES = [
  {
    id: "us-shipping",
    type: "trust",
    prefix: "Complimentary Gift Wrapping & Insured US Shipping",
    highlight: "IGI & GIA Certified",
    suffix: "",
  },
  {
    id: "us-returns",
    type: "trust",
    prefix: "Free 30-Day Hassle-Free Returns &",
    highlight: "Lifetime Manufacturing Warranty",
    suffix: "",
  },
];

export default function AnnouncementBanner() {
  const [slides, setSlides] = useState(DEFAULT_TRUST_SLIDES);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const isDismissed = sessionStorage.getItem("promoBannerDismissed");
    if (isDismissed === "true") {
      setIsVisible(false);
      return;
    }

    async function fetchPromos() {
      try {
        const { data, error } = await supabase
          .from("promo_codes")
          .select("*, collections(name)")
          .eq("is_active", true)
          .eq("show_in_banner", true);

        if (!error && data && data.length > 0) {
          const now = new Date();
          const validCodes = data.filter((promo) => {
            if (promo.start_date && now < new Date(promo.start_date)) return false;
            if (promo.end_date) {
              const end = new Date(promo.end_date);
              end.setHours(23, 59, 59, 999);
              if (now > end) return false;
            }
            return true;
          });

          if (validCodes.length > 0) {
            const promoSlides = validCodes.map((promo) => {
              const safeTarget = getSafeBannerCollectionLabel(promo.collections?.name);
              return {
                id: promo.id || promo.code,
                type: "promo",
                prefix: "Use code",
                highlight: promo.code,
                suffix: `for ${promo.discount_percentage}% off ${safeTarget || "select fine jewelry"}`,
              };
            });
            setSlides([...DEFAULT_TRUST_SLIDES, ...promoSlides]);
          }
        }
      } catch (err) {
        console.error("Failed to fetch announcement promos:", err);
      }
    }

    fetchPromos();
  }, []);

  if (!isVisible || slides.length === 0) return null;

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem("promoBannerDismissed", "true");
  };

  const renderSlideGroup = (groupKey) => (
    <div key={groupKey} className="flex items-center shrink-0">
      {slides.map((slide) => (
        <div
          key={`${groupKey}-${slide.id}`}
          className="flex items-center shrink-0 px-6 sm:px-10"
        >
          <p className="text-[10px] sm:text-[11px] font-inter font-normal text-[#EAE4DC] uppercase tracking-[1.8px] whitespace-nowrap">
            {slide.type === "promo" ? (
              <>
                {slide.prefix}{" "}
                <span className="font-semibold underline underline-offset-2 text-[#D6B48F]">
                  {slide.highlight}
                </span>{" "}
                {slide.suffix}
              </>
            ) : (
              <>
                {slide.prefix} &bull;{" "}
                <span className="font-medium text-[#D6B48F]">
                  {slide.highlight}
                </span>
                {slide.suffix}
              </>
            )}
          </p>
          <span
            className="ml-6 sm:ml-10 w-1 h-1 rotate-45 bg-[#C9A47B] inline-block shrink-0"
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-[#182C25] text-[#FDFCFB] py-2 relative overflow-hidden border-b border-[#C9A47B]/35 select-none">
      {/* Continuous seamless right-to-left scrolling marquee (duplicated twice for infinite loop) */}
      <div className="animate-announcement-marquee items-center">
        {renderSlideGroup("track-a")}
        {renderSlideGroup("track-b")}
      </div>

      {/* Subtle right fade + dismiss button */}
      <div className="absolute right-0 top-0 bottom-0 flex items-center pl-8 pr-3 sm:pr-4 bg-gradient-to-l from-[#182C25] via-[#182C25]/95 to-transparent z-10">
        <button
          onClick={handleDismiss}
          className="p-1 text-[#EAE4DC]/70 hover:text-[#D6B48F] transition-colors"
          aria-label="Dismiss announcement"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
