"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Droplets,
  ShieldCheck,
  AlertTriangle,
  Check,
  ArrowRight,
  Clock,
  Box,
} from "lucide-react";

const CARE_HERO_IMG =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/why-everyday-luxury.jpg";

const DAILY_HABITS = [
  {
    num: "01",
    title: "Put Jewelry On Last",
    text: "Finish hairspray, fragrance, sunscreen, and hand lotions before slipping on rings, bracelets, or diamond studs.",
  },
  {
    num: "02",
    title: "Take Off First",
    text: "Remove fine pieces before swimming, hot tubs, showering, lifting weights, or high-impact workouts.",
  },
  {
    num: "03",
    title: "Chemical-Free Zone",
    text: "Keep solid 14K/18K gold and platinum clear of chlorine bleach, ammonia, acetone, and abrasive cleaners.",
  },
  {
    num: "04",
    title: "Protect Your Settings",
    text: "Slide rings off before gardening, moving luggage, or kitchen prep to prevent knocks that shift prong alignment.",
  },
];

const CLEANING_STEPS = [
  {
    step: "01",
    title: "Warm Mild-Soap Bath",
    text: "Fill a small ceramic or glass bowl with lukewarm water and add two drops of gentle, fragrance-free liquid dish soap.",
  },
  {
    step: "02",
    title: "10–15 Minute Soak",
    text: "Submerge rings, studs, or bracelets for 10 to 15 minutes so natural skin oils and lotion residue soften under facets.",
  },
  {
    step: "03",
    title: "Soft Bristle Brush",
    text: "Gently sweep underneath diamond pavilions and behind open cathedral galleries with a dedicated extra-soft baby toothbrush.",
  },
  {
    step: "04",
    title: "Warm Rinse (Plugged Drain)",
    text: "Rinse thoroughly under clean warm running water—always close the sink stopper or place pieces inside a fine mesh strainer.",
  },
  {
    step: "05",
    title: "Lint-Free Cloth Dry",
    text: "Pat dry cleanly with a soft microfiber or cotton jewelry cloth. Avoid paper towels or tissue fibers that snag prongs.",
  },
];

const AVOID_LIST = [
  "At-home countertop ultrasonic tubs on micro-pavé or shared-prong settings (vibrations can loosen unchecked melee)",
  "Toothpaste, baking soda pastes, or scouring powders that scratch soft 14K/18K gold polish",
  "Chlorine pools, hot tubs, and household bleach (which weaken gold alloy solder joints over time)",
  "Drying fine jewelry with rough paper towels or facial tissues",
];

const METAL_CARE_TABS = [
  {
    id: "yellow",
    label: "14K & 18K Yellow Gold",
    eyebrow: "Classic Warm Luster",
    summary:
      "Solid yellow gold never rusts or corrodes in clean water, though lotions and soaps dull surface light over time. Periodic warm-soap rinses and light microfiber buffing restore its warm champagne gleam.",
    tips: [
      "Naturally hypoallergenic and retains true color for life (no plating required)",
      "Polish lightly with a non-abrasive microfiber jewelry cloth between deep soaks",
      "Remove before chlorinated pools to preserve crisp solder integrity",
    ],
  },
  {
    id: "white",
    label: "14K & 18K White Gold",
    eyebrow: "Bright Rhodium Finish",
    summary:
      "White gold gets its icy bright mirror tone from an outer finish of rhodium over pure gold alloy. With continuous wear on rings, subtle warmth can gradually show on underside bands—easily restored with re-plating.",
    tips: [
      "Complimentary annual white-gold rhodium refresh included under Lifetime Warranty",
      "Avoid abrasive polishing pads that wear down the bright outer rhodium layer prematurely",
      "Rinse clean after hand creams to keep diamond fire crisp against cool white prongs",
    ],
  },
  {
    id: "rose",
    label: "14K & 18K Rose Gold",
    eyebrow: "Romantic Blush Alloy",
    summary:
      "Alloyed with copper for its signature warm blush glow, solid rose gold holds structural hardness slightly above yellow gold while developing a deep, rich sheen over decades.",
    tips: [
      "Keep away from silver dips or harsh chemical tarnished metal removers",
      "Warm mild dish-soap soak restores clean sparkle safely around rose gold bezels",
      "Store separately in individual compartments to prevent friction scratches",
    ],
  },
  {
    id: "platinum",
    label: "950 Platinum",
    eyebrow: "Dense Naturally White Metal",
    summary:
      "At 95% pure platinum, this dense heirloom metal never fades from pure white and never needs rhodium re-plating. Over time, wear creates a soft satin patina cherished by many collectors, or polish brings back high mirror shine.",
    tips: [
      "Zero metal loss when scratched—metal merely shifts and can be effortlessly re-burnished",
      "Naturally white through and through with crisp prong grip strength",
      "Annual studio ultrasonic cleaning & buff keeps mirror polish brand-new",
    ],
  },
];

export default function JewelryCareExperience() {
  const [activeMetalId, setActiveMetalId] = useState("yellow");
  const currentMetal =
    METAL_CARE_TABS.find((m) => m.id === activeMetalId) || METAL_CARE_TABS[0];

  return (
    <>
      {/* 1. Split Editorial Jewelry Care Masthead */}
      <section className="w-full bg-[#FDFCFB] border-b border-[#E8DFD8] py-14 md:py-20 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 mb-4">
              <Droplets className="w-4 h-4 text-[#9E7652]" />
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652]">
                Fine Jewelry Care &amp; Maintenance
              </span>
            </div>

            <h1 className="font-cormorant font-normal text-[40px] sm:text-[54px] lg:text-[60px] text-[#3A2D27] leading-[1.06]">
              Keep Every Facet
              <span className="block italic text-[#9E7652]">
                Radiant for Life.
              </span>
            </h1>

            <p className="font-inter font-light text-[15px] sm:text-[16px] text-[#3A2D27]/80 leading-[1.85] mt-5 max-w-2xl">
              Diamonds naturally attract everyday oils and hand creams that mute light refraction. A simple five-minute warm soak at home and an annual studio check keep solid gold settings and lab-grown brilliance spotless.
            </p>

            {/* Quick Section Pills */}
            <div className="flex flex-wrap items-center gap-2.5 mt-8">
              <a
                href="#daily-rituals"
                className="px-4 py-2 rounded-full bg-[#3A2D27] text-[#FDFCFB] font-inter text-[11px] uppercase tracking-[1.3px] transition-colors"
              >
                01 Daily Habits
              </a>
              <a
                href="#gentle-wash"
                className="px-4 py-2 rounded-full bg-[#F5EFEB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.3px] text-[#3A2D27] transition-colors"
              >
                02 5-Step Wash
              </a>
              <a
                href="#metal-care"
                className="px-4 py-2 rounded-full bg-[#F5EFEB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.3px] text-[#3A2D27] transition-colors"
              >
                03 Metal Guide
              </a>
              <a
                href="#annual-service"
                className="px-4 py-2 rounded-full bg-[#F5EFEB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.3px] text-[#3A2D27] transition-colors"
              >
                04 Storage &amp; Service
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[3/4] max-h-[520px] overflow-hidden rounded-[8px] border border-[#E8DFD8] bg-[#F5EFEB] shadow-[0_14px_36px_rgba(58,45,39,0.08)]">
              <img
                src={CARE_HERO_IMG}
                alt="14K gold diamond studs, floating bezel necklace, and stacked solitaire ring on linen"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4 Daily Care Rituals */}
      <section
        id="daily-rituals"
        className="w-full bg-[#F5EFEB] border-b border-[#E8DFD8] py-16 md:py-20 px-6 sm:px-10 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2">
                Everyday Wearability
              </span>
              <h2 className="font-cormorant font-normal text-[34px] sm:text-[42px] text-[#3A2D27] leading-tight">
                Four Daily Habits Worth Keeping
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DAILY_HABITS.map((item) => (
              <div
                key={item.num}
                className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[8px] p-6 sm:p-7"
              >
                <span className="font-cormorant italic text-[26px] text-[#CFA886] leading-none block mb-3">
                  {item.num}
                </span>
                <h3 className="font-cormorant text-[23px] text-[#3A2D27] font-normal mb-2">
                  {item.title}
                </h3>
                <p className="font-inter font-light text-[13.5px] text-[#3A2D27]/78 leading-[1.75]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Safe 5-Step At-Home Cleaning + What to Avoid */}
      <section
        id="gentle-wash"
        className="w-full bg-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 5-Step Guide */}
          <div className="lg:col-span-7">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2.5">
              At-Home Maintenance
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#3A2D27] leading-tight mb-8">
              How to Clean Safely at Home
            </h2>

            <div className="divide-y divide-[#E8DFD8] border-t border-b border-[#E8DFD8]">
              {CLEANING_STEPS.map((s) => (
                <div key={s.step} className="py-5 flex items-start gap-5">
                  <span className="font-cormorant italic text-[26px] text-[#CFA886] leading-none shrink-0 mt-0.5">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="font-cormorant text-[22px] text-[#3A2D27] font-normal mb-1">
                      {s.title}
                    </h3>
                    <p className="font-inter font-light text-[14px] text-[#3A2D27]/78 leading-relaxed">
                      {s.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Caution Panel (Zero Emoji) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="bg-[#F5EFEB] border border-[#CFA886]/60 rounded-[8px] p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#FDFCFB] border border-[#CFA886]/50 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-[#9E7652] stroke-[1.6]" />
                </div>
                <h3 className="font-cormorant text-[26px] text-[#3A2D27] font-normal">
                  What to Avoid at Home
                </h3>
              </div>

              <p className="font-inter font-light text-[13.5px] text-[#3A2D27]/80 leading-relaxed mb-5">
                Leave ultrasonic baths to our master bench after prongs have been checked—these everyday items can dull metal polish or loosen pavé settings:
              </p>

              <ul className="space-y-3 font-inter text-[13.5px] text-[#3A2D27]/85 font-light">
                {AVOID_LIST.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9E7652] mt-2 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Velvet Espresso Interactive Metal Guide + Storage & Annual Warranty */}
      <section
        id="metal-care"
        className="w-full bg-[#3A2D27] text-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto space-y-16">
          {/* Interactive Metal Tabs */}
          <div>
            <div className="max-w-2xl mb-10">
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#CFA886] block mb-2.5">
                By Precious Alloy
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[42px] text-[#FDFCFB] leading-tight">
                Care Tailored to Your Metal
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-7">
              {METAL_CARE_TABS.map((m) => {
                const isSelected = m.id === activeMetalId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveMetalId(m.id)}
                    className={`text-left px-5 py-4 rounded-[6px] border transition-all font-inter text-[12px] font-medium tracking-[0.5px] ${
                      isSelected
                        ? "bg-[#FDFCFB] border-[#FDFCFB] text-[#3A2D27]"
                        : "bg-[#FDFCFB]/[0.05] border-[#FDFCFB]/15 text-[#E8DFD8] hover:border-[#CFA886]"
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>

            <div className="bg-[#FDFCFB] text-[#3A2D27] rounded-[8px] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3">
                <span className="font-inter text-[10px] uppercase tracking-[2px] text-[#9E7652] font-semibold block">
                  {currentMetal.eyebrow}
                </span>
                <h3 className="font-cormorant text-[32px] text-[#3A2D27] font-normal">
                  {currentMetal.label}
                </h3>
                <p className="font-inter font-light text-[14.5px] text-[#3A2D27]/80 leading-[1.8]">
                  {currentMetal.summary}
                </p>
              </div>

              <div className="lg:col-span-6 bg-[#F5EFEB] border border-[#E8DFD8] rounded-[6px] p-6 space-y-3">
                {currentMetal.tips.map((tip) => (
                  <div
                    key={tip}
                    className="flex items-start gap-2.5 font-inter text-[13.5px] text-[#3A2D27]/85"
                  >
                    <Check className="w-4 h-4 text-[#9E7652] shrink-0 mt-1" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Storage & Annual Complimentary Studio Inspection */}
          <div
            id="annual-service"
            className="grid grid-cols-1 md:grid-cols-2 gap-7 pt-12 border-t border-[#FDFCFB]/15"
          >
            <div className="bg-[#FDFCFB]/[0.05] border border-[#FDFCFB]/15 rounded-[8px] p-7 sm:p-9">
              <div className="flex items-center gap-3 mb-4">
                <Box className="w-5 h-5 text-[#CFA886]" />
                <h3 className="font-cormorant text-[26px] text-[#FDFCFB] font-normal">
                  Smart Storage Habits
                </h3>
              </div>
              <ul className="space-y-3 font-inter font-light text-[14px] text-[#E8DFD8]/85 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CFA886] mt-2 shrink-0" />
                  <span>Store rings, studs, and bracelets in individual velvet slots—diamonds can scratch neighboring gold pieces if tossed loosely together.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CFA886] mt-2 shrink-0" />
                  <span>Keep clasps fastened on tennis bracelets and chains when traveling to avoid kinks or tangles.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CFA886] mt-2 shrink-0" />
                  <span>Retain your velvet Blush &amp; Brilliance case and archival IGI dossier in a cool, dry bedroom drawer.</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#FDFCFB]/[0.05] border border-[#CFA886]/40 rounded-[8px] p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-[#CFA886]" />
                  <h3 className="font-cormorant text-[26px] text-[#FDFCFB] font-normal">
                    Annual Complimentary Bench Check
                  </h3>
                </div>
                <p className="font-inter font-light text-[14px] text-[#E8DFD8]/85 leading-[1.8]">
                  Every 12 months under your Lifetime Manufacturing Warranty, send your piece back for complimentary prong tension inspection, studio ultrasonic cleaning, polish touch-up, and White Gold rhodium re-plating.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-7 pt-6 border-t border-[#FDFCFB]/15">
                <Link
                  href="/shipping-warranty"
                  className="inline-flex items-center justify-center bg-[#FDFCFB] text-[#3A2D27] hover:bg-[#F5EFEB] font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-6 py-3.5 rounded-[2px] transition-colors"
                >
                  View Warranty Details
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 font-inter font-medium text-[11px] uppercase tracking-[1.6px] text-[#CFA886] hover:text-[#FDFCFB] transition-colors"
                >
                  <span>Schedule Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
