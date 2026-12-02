"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Truck,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

const TESTIMONIALS = [
  {
    initials: "SM",
    name: "Sophia M.",
    location: "New York, NY",
    occasion: "Anniversary",
    rating: 5,
    text: "I ordered the 14K White Gold Oval Solitaire for our anniversary and wear it every single day. The diamond fire is unreal in sunlight, and the velvet presentation box felt truly Fifth Avenue luxury.",
    piece: "Cathedral Oval Solitaire Ring · 14K White Gold",
    href: "/shop/cathedral-oval-solitaire-engagement-ring",
    ctaLabel: "View Piece",
  },
  {
    initials: "HR",
    name: "Hannah R.",
    location: "Austin, TX",
    occasion: "Engagement",
    rating: 5,
    text: "I compared several online jewelers before choosing Blush & Brilliance. Our IGI-certified radiant hidden halo gave us nearly double the carat size within budget, with effortless insured FedEx delivery.",
    piece: "Hidden Halo Radiant Diamond Ring · 14K Yellow Gold",
    href: "/shop/hidden-halo-radiant-diamond-ring",
    ctaLabel: "View Piece",
  },
  {
    initials: "CT",
    name: "Claire T.",
    location: "Los Angeles, CA",
    occasion: "Everyday Fine",
    rating: 5,
    text: "Fast insured delivery to California, luminous packaging, and zero compromise on sparkle. I've collected fine jewelry for years and these 4-prong diamond studs never leave my ears.",
    piece: "4-Prong Lab Diamond Stud Earrings",
    href: "/shop/4-prong-lab-diamond-stud-earrings",
    ctaLabel: "View Piece",
  },
  {
    initials: "RD",
    name: "Rachel D.",
    location: "Chicago, IL",
    occasion: "Custom Bespoke",
    rating: 5,
    text: "Working with their concierge on a custom three-stone setting was seamless from CAD sketches to final IGI certification. They matched my exact US ring size and kept me updated at every stage.",
    piece: "Bespoke Oval Three-Stone · Custom Design",
    href: "/custom-order",
    ctaLabel: "Design Yours",
  },
  {
    initials: "MK",
    name: "Madison K.",
    location: "Seattle, WA",
    occasion: "Bridal Set",
    rating: 5,
    text: "The cathedral engagement ring and micro-pavé band sit completely flush together. Knowing our diamonds are conflict-free, laser-inscribed, and crafted in recycled 14K gold made the moment even sweeter.",
    piece: "Cathedral Engagement & Pavé Bridal Set",
    href: "/shop/cathedral-engagement-pave-band-bridal-set",
    ctaLabel: "View Piece",
  },
  {
    initials: "LP",
    name: "Lauren P.",
    location: "Miami, FL",
    occasion: "Milestone Gift",
    rating: 5,
    text: "Bought the tennis bracelet for a milestone birthday and the fluidity on the wrist is gorgeous. Every diamond catches light cleanly without flipping, and insured doorstep delivery required my signature.",
    piece: "Four-Prong Lab Diamond Tennis Bracelet",
    href: "/shop/four-prong-lab-diamond-tennis-bracelet",
    ctaLabel: "View Piece",
  },
];

function TestimonialCard({ item }) {
  return (
    <article className="bg-[#F5EFEB] border border-[#E8DFD8] rounded-[10px] p-7 sm:p-8 flex flex-col justify-between shadow-[0_2px_18px_rgba(58,45,39,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(58,45,39,0.08)]">
      <div>
        {/* Top Row: Stars & Occasion Pill */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <div
            className="text-[#CFA886] text-[15px] tracking-[2px]"
            aria-label={`${item.rating} out of 5 stars`}
          >
            {"★".repeat(item.rating)}
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] font-inter font-medium text-[10px] tracking-[1.4px] uppercase text-[#3A2D27]/75">
            {item.occasion}
          </span>
        </div>

        {/* Review Quote */}
        <p className="font-cormorant italic text-[18px] sm:text-[19px] text-[#3A2D27] leading-[1.68] mb-6">
          &ldquo;{item.text}&rdquo;
        </p>
      </div>

      <div>
        {/* Reviewer Identity Row */}
        <div className="flex items-center gap-3.5 mb-5">
          <div
            className="w-10 h-10 rounded-full bg-[#FDFCFB] border border-[#CFA886]/60 flex items-center justify-center shrink-0 shadow-[0_1px_4px_rgba(58,45,39,0.06)]"
            aria-hidden="true"
          >
            <span className="font-cormorant font-semibold text-[15px] tracking-[0.8px] text-[#3A2D27]">
              {item.initials}
            </span>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-inter font-medium text-[14px] text-[#3A2D27]">
                {item.name}
              </h3>
              <span className="inline-flex items-center gap-1 font-inter font-medium text-[10px] tracking-[0.8px] uppercase text-[#8A6240]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#CFA886]" />
                Verified Collector
              </span>
            </div>
            <p className="font-inter font-light text-[12px] text-[#3A2D27]/65 mt-0.5">
              {item.location}
            </p>
          </div>
        </div>

        {/* Purchased Piece Footer */}
        <div className="border-t border-[#E8DFD8] pt-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="block font-inter text-[10px] uppercase tracking-[1.4px] text-[#3A2D27]/50">
              Purchased Piece
            </span>
            <p className="font-inter font-medium text-[12px] text-[#3A2D27]/85 truncate mt-0.5">
              {item.piece}
            </p>
          </div>
          <Link
            href={item.href}
            className="inline-flex items-center gap-1 shrink-0 font-inter font-medium text-[11px] uppercase tracking-[1.2px] text-[#3A2D27] hover:text-[#9E7652] transition-colors py-1"
          >
            {item.ctaLabel}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const [desktopPage, setDesktopPage] = useState(0); // 0 -> reviews 0..2, 1 -> reviews 3..5
  const [mobileIndex, setMobileIndex] = useState(0); // 0..5
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const minSwipeDistance = 50;

  const totalDesktopPages = Math.ceil(TESTIMONIALS.length / 3);
  const visibleDesktopItems = TESTIMONIALS.slice(
    desktopPage * 3,
    desktopPage * 3 + 3
  );

  const handlePrevDesktop = () => {
    setDesktopPage((prev) => (prev === 0 ? totalDesktopPages - 1 : prev - 1));
  };

  const handleNextDesktop = () => {
    setDesktopPage((prev) => (prev === totalDesktopPages - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart === null || touchEnd === null) return;
    const distance = touchStart - touchEnd;

    if (distance > minSwipeDistance && mobileIndex < TESTIMONIALS.length - 1) {
      setMobileIndex((prev) => prev + 1);
    }
    if (distance < -minSwipeDistance && mobileIndex > 0) {
      setMobileIndex((prev) => prev - 1);
    }
  };

  return (
    <section
      id="testimonials"
      className="w-full bg-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12 border-t border-[#E8DFD8] select-none"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <span className="font-inter font-medium text-[11px] tracking-[2.5px] uppercase text-[#CFA886] mb-3">
            Verified US Collectors
          </span>
          <h2 className="font-cormorant font-normal text-[36px] sm:text-[42px] text-[#3A2D27] leading-tight">
            Stories of Everyday Luxury
          </h2>
          <div className="w-[60px] h-[1px] bg-[#CFA886] mt-4 mb-7" />

          {/* Overall Rating & Trust Proof Strip */}
          <div className="inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-3 bg-[#F5EFEB] border border-[#E8DFD8] rounded-full px-5 sm:px-7 py-2.5 shadow-[0_1px_8px_rgba(58,45,39,0.03)]">
            <div className="flex items-center gap-2">
              <span className="text-[#CFA886] text-[13px] tracking-[1px]">
                ★★★★★
              </span>
              <span className="font-inter font-medium text-[12px] text-[#3A2D27]">
                4.9 / 5.0 Average Rating
              </span>
            </div>
            <span
              className="hidden sm:inline-block w-[1px] h-3.5 bg-[#E8DFD8]"
              aria-hidden="true"
            />
            <div className="flex items-center gap-1.5 font-inter text-[12px] text-[#3A2D27]/80">
              <Award className="w-3.5 h-3.5 text-[#CFA886]" />
              <span>100% IGI-Certified Lab Diamonds</span>
            </div>
            <span
              className="hidden sm:inline-block w-[1px] h-3.5 bg-[#E8DFD8]"
              aria-hidden="true"
            />
            <div className="flex items-center gap-1.5 font-inter text-[12px] text-[#3A2D27]/80">
              <Truck className="w-3.5 h-3.5 text-[#CFA886]" />
              <span>Insured US FedEx Delivery</span>
            </div>
          </div>
        </div>

        {/* Desktop Carousel Controls Row */}
        <div className="hidden md:flex items-center justify-between mb-6">
          <p className="font-inter text-[12px] tracking-[0.8px] uppercase text-[#3A2D27]/55">
            Showing {desktopPage * 3 + 1}–
            {Math.min(desktopPage * 3 + 3, TESTIMONIALS.length)} of{" "}
            {TESTIMONIALS.length} Collector Stories
          </p>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 mr-1">
              {Array.from({ length: totalDesktopPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setDesktopPage(idx)}
                  aria-label={`View collector stories page ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    desktopPage === idx
                      ? "w-6 bg-[#3A2D27]"
                      : "w-2 bg-[#3A2D27]/20 hover:bg-[#3A2D27]/40"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handlePrevDesktop}
              aria-label="Previous collector reviews"
              className="w-9 h-9 rounded-full border border-[#E8DFD8] bg-[#FDFCFB] text-[#3A2D27] flex items-center justify-center hover:border-[#CFA886] hover:bg-[#F5EFEB] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextDesktop}
              aria-label="Next collector reviews"
              className="w-9 h-9 rounded-full border border-[#E8DFD8] bg-[#FDFCFB] text-[#3A2D27] flex items-center justify-center hover:border-[#CFA886] hover:bg-[#F5EFEB] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop 3-Column Paginated Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-7 lg:gap-8">
          {visibleDesktopItems.map((item) => (
            <TestimonialCard key={item.name} item={item} />
          ))}
        </div>

        {/* Mobile Swipe Single-Card Carousel */}
        <div
          className="md:hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <TestimonialCard item={TESTIMONIALS[mobileIndex]} />

          {/* Mobile Pagination Controls */}
          <div className="flex items-center justify-between mt-6 px-1">
            <button
              type="button"
              onClick={() =>
                setMobileIndex((prev) =>
                  prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
                )
              }
              aria-label="Previous review"
              className="w-9 h-9 rounded-full border border-[#E8DFD8] bg-[#FDFCFB] text-[#3A2D27] flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setMobileIndex(idx)}
                  aria-label={`Go to review by ${item.name}`}
                  className={`h-2 rounded-full transition-all ${
                    mobileIndex === idx
                      ? "w-5 bg-[#3A2D27]"
                      : "w-2 bg-[#3A2D27]/20"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setMobileIndex((prev) =>
                  prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
                )
              }
              aria-label="Next review"
              className="w-9 h-9 rounded-full border border-[#E8DFD8] bg-[#FDFCFB] text-[#3A2D27] flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Conversion CTA Row Right Above Velvet Espresso Footer */}
        <div className="mt-14 pt-10 border-t border-[#E8DFD8] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="font-cormorant text-[24px] sm:text-[26px] text-[#3A2D27] leading-snug">
              Ready to find your signature sparkle?
            </p>
            <p className="font-inter font-light text-[13px] text-[#3A2D27]/70 mt-1">
              Crafted to order in solid 14K &amp; 18K gold with complimentary insured US shipping.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-sm bg-[#3A2D27] text-[#F5EFEB] font-inter font-medium text-[11px] tracking-[1.8px] uppercase hover:bg-[#4E3D35] transition-colors"
            >
              Explore Bestsellers
            </Link>
            <Link
              href="/custom-order"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-sm border border-[#3A2D27] text-[#3A2D27] font-inter font-medium text-[11px] tracking-[1.8px] uppercase hover:bg-[#3A2D27] hover:text-[#F5EFEB] transition-colors"
            >
              Start a Custom Design
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
