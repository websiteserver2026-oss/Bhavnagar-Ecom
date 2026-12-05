"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Ruler,
  ShieldCheck,
  Layers,
  Award,
} from "lucide-react";

const SUPABASE_IMG_BASE =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images";

const BENCH_HERO_URL = `${SUPABASE_IMG_BASE}/editorial/craft-goldsmith-bench.jpg`;
const METAL_ALLOYS_URL = `${SUPABASE_IMG_BASE}/editorial/learn-metal-alloys.jpg`;
const SETTING_MACRO_URL = `${SUPABASE_IMG_BASE}/editorial/craft-setting-macro.jpg`;
const FINISHED_ARTISTRY_URL = `${SUPABASE_IMG_BASE}/editorial/craft-finished-artistry.jpg`;

const ATELIER_STAGES = [
  {
    step: "Stage 01",
    title: "CAD Modeling & Proportion",
    tolerance: "0.05 mm Digital Tolerance",
    headline: "Balanced Before Gold Ever Touches the Flame",
    summary:
      "Every engagement ring, stud basket, and articulated bracelet begins as a precision 3D CAD blueprint. We calibrate band wall thickness, cathedral arch angles, and gallery height so neighboring wedding bands stack cleanly without friction.",
    highlights: [
      "Proportions scaled to exact center carat weight",
      "Calculated stone spacing to prevent rubbing",
      "Flush-stacking clearance built into every solitaire",
    ],
    image: BENCH_HERO_URL,
    imageAlt: "Master goldsmith CAD sketch and solid gold castings on an oak workbench",
  },
  {
    step: "Stage 02",
    title: "Solid Precious Metal Casting",
    tolerance: "100% Recycled 14K, 18K & PT950",
    headline: "Dense Castings Built Without Shortcuts",
    summary:
      "We cast using solid recycled 14K & 18K gold alloys and 950 platinum — never brass cores, never heavy electroplating, and never porous hollow shanks. Raw castings are sprue-trimmed and annealed by hand.",
    highlights: [
      "Vacuum-cast density for enduring structural strength",
      "Hypoallergenic, 100% nickel-free gold alloys",
      "US quarter-size precision from Size 3 to Size 10",
    ],
    image: METAL_ALLOYS_URL,
    imageAlt: "14K yellow gold, white gold, rose gold, and 950 platinum ring mountings",
  },
  {
    step: "Stage 03",
    title: "Microscopic Diamond Seating",
    tolerance: "Inspected at 10x – 20x Magnification",
    headline: "Hand-Set Prongs That Lock Light & Security",
    summary:
      "Each stone seat is hand-carved with fine steel burs to fit its exact diamond girdle diameter. Prongs are shaped into crisp claw or rounded beads so knitwear and hair never snag while diamond pavilions stay bright.",
    highlights: [
      "Low-profile prongs milled close to the stone girdle",
      "Open gallery bridges allowing natural side light",
      "Individually tension-tested pavé and tennis hinges",
    ],
    image: SETTING_MACRO_URL,
    imageAlt: "14K yellow gold diamond setting macro showing mirror inner finish",
  },
  {
    step: "Stage 04",
    title: "Three-Stage Polish & Verification",
    tolerance: "IGI / GIA Girdle Inscription Match",
    headline: "Gallery Mirror Finish — Inside and Out",
    summary:
      "Before release, every piece passes through tripoli, jeweler's rouge, and ultrasonic baths, followed by optical inspection of diamond symmetry and physical girdle-number matching against its IGI dossier.",
    highlights: [
      "Comfort-fit interior band bevel felt on every slip-on",
      "Articulated bracelet links tested for smooth drape",
      "Signed quality release before insured US dispatch",
    ],
    image: FINISHED_ARTISTRY_URL,
    imageAlt: "Finished 14K gold emerald-cut ring, eternity band, and halo huggies on travertine",
  },
];

const ENGINEERING_DETAILS = [
  {
    num: "01",
    title: "Low-Snag Claw & Compass Prongs",
    text: "Tapered tips hug the diamond girdle flush — protecting corners on emerald, oval, and radiant cuts while preserving clean sightlines.",
  },
  {
    num: "02",
    title: "Flush Wedding Band Clearance",
    text: "Our cathedral and hidden-halo baskets sit just high enough so your eternity band meets the solitaire shank edge without a harsh gap.",
  },
  {
    num: "03",
    title: "Contoured Comfort-Fit Interiors",
    text: "Rings are polished with a gentle dome inside the shank so wider bands glide effortlessly over knuckles and breathe all day.",
  },
  {
    num: "04",
    title: "Anti-Flip Tennis Bracelet Links",
    text: "Each basket pivot on our four-prong tennis bracelets is calibrated to flex softly along your wrist bone without twisting upside down.",
  },
];

const METAL_ALLOY_PROFILES = [
  {
    id: "yellow",
    name: "14K & 18K Yellow Gold",
    swatch: "#E6CA97",
    purity: "58.3% (14K) / 75.0% (18K) Pure Gold",
    character: "Warm Champagne Hue",
    note: "Our #1 classic engagement choice in the US. Warm yellow alloys contrast dramatically against icy DEF colorless diamonds while maintaining timeless heirloom luster.",
    pairing: "Pairs effortlessly with Oval, Radiant, and Emerald cuts.",
  },
  {
    id: "white",
    name: "14K & 18K White Gold",
    swatch: "#E5E7EB",
    purity: "Nickel-Free Palladium-Alloyed White Gold",
    character: "Mirror Rhodium Brilliance",
    note: "Naturally bright, cool-toned precious alloy finished with bright rhodium plating for crisp light reflection along hidden halos and pavé shoulders.",
    pairing: "Enhances D–F colorless center stones and crisp step cuts.",
  },
  {
    id: "rose",
    name: "14K & 18K Rose Gold",
    swatch: "#E8B4A8",
    purity: "Balanced Gold & Pure Copper Alloy",
    character: "Warm Blush Patina",
    note: "Blended for a refined champagne-blush undertone (never harsh brassy orange), lending soft vintage warmth against every skin tone.",
    pairing: "Gorgeous on Pear, Cushion, and delicate stackable eternity bands.",
  },
  {
    id: "platinum",
    name: "950 Solid Platinum",
    swatch: "#D1D5DB",
    purity: "95.0% Pure Platinum (PT950)",
    character: "Dense Lifetime Permanence",
    note: "Naturally silver-white metal that never fades in color and holds precious diamond prongs with maximum density and minimal metal displacement over decades.",
    pairing: "Ideal for daily heirloom solitaires and delicate pave prong settings.",
  },
];

const MATERIAL_PILLARS = [
  {
    icon: Layers,
    eyebrow: "Alloys & Purity",
    title: "Solid 14K, 18K & 950 Platinum",
    points: [
      "Warm Champagne 14K & 18K Yellow Gold",
      "Crisp Rhodium-Finished 14K White Gold",
      "Soft Champagne 14K Rose Gold & 950 Platinum",
    ],
  },
  {
    icon: Ruler,
    eyebrow: "Optical Selection",
    title: "Cut Performance Over Paper",
    points: [
      "DEF & G–H Color Matched Across Pairs",
      "VS1+ Eye-Clean Clarity Under Daylight",
      "Symmetry Vetted for Zero Bow-Tie Shadows",
    ],
  },
  {
    icon: Award,
    eyebrow: "Recognized Dossiers",
    title: "Independent IGI & GIA Grading",
    points: [
      "Microscopic Laser Inscription on Girdle",
      "Full Carat, Measurement & Cut Breakdown",
      "Verified Serial Lookup Prior to Shipping",
    ],
  },
];

export default function CraftShowcase() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeMetalId, setActiveMetalId] = useState("yellow");

  const currentStage = ATELIER_STAGES[activeStageIdx] || ATELIER_STAGES[0];
  const currentMetal =
    METAL_ALLOY_PROFILES.find((m) => m.id === activeMetalId) || METAL_ALLOY_PROFILES[0];

  const handleStageStep = (delta) => {
    setActiveStageIdx((prev) => {
      const next = prev + delta;
      if (next < 0) return ATELIER_STAGES.length - 1;
      if (next >= ATELIER_STAGES.length) return 0;
      return next;
    });
  };

  return (
    <>
      {/* 1. Full-Width Atelier Noir Asymmetric Hero */}
      <section className="w-full bg-[#161210] text-[#FDFCFB] py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#C9A47B]/30">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 bg-[#182C25] border border-[#C9A47B]/40 px-3.5 py-1.5 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6B48F]" aria-hidden="true" />
              <span className="font-inter font-medium text-[10.5px] tracking-[2.4px] uppercase text-[#D6B48F]">
                Inside the Atelier
              </span>
            </div>

            <h1 className="font-cormorant font-normal text-[42px] sm:text-[54px] lg:text-[62px] text-[#FDFCFB] leading-[1.05]">
              Where Precision
              <span className="block italic text-[#D6B48F]">Meets Warmth.</span>
            </h1>

            <p className="font-inter font-light text-[15px] text-[#D8CFC6] leading-[1.82] mt-5">
              True craft is never loud. You feel it in the smooth glide of a comfort-fit interior band, the clean click of an articulated bracelet clasp, and the way a hand-set diamond catches morning light across your desk.
            </p>

            <div className="mt-7 pt-6 border-t border-white/15 grid grid-cols-3 gap-4">
              <div>
                <p className="font-cormorant text-[28px] text-[#D6B48F] leading-none">
                  0.05 mm
                </p>
                <p className="font-inter font-light text-[11.5px] text-[#CFC7BE] mt-1.5">
                  CAD Seat Calibration
                </p>
              </div>
              <div>
                <p className="font-cormorant text-[28px] text-[#D6B48F] leading-none">
                  10x–20x
                </p>
                <p className="font-inter font-light text-[11.5px] text-[#CFC7BE] mt-1.5">
                  Microscope Inspection
                </p>
              </div>
              <div>
                <p className="font-cormorant text-[28px] text-[#D6B48F] leading-none">
                  14K / PT
                </p>
                <p className="font-inter font-light text-[11.5px] text-[#CFC7BE] mt-1.5">
                  Recycled Solid Alloys
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <a
                href="#bench-process"
                className="inline-flex items-center justify-center gap-2 bg-[#182C25] border border-[#C9A47B]/45 text-[#FDFCFB] hover:bg-[#D6B48F] hover:text-[#161210] font-inter font-medium text-[11.5px] uppercase tracking-[1.8px] px-7 py-4 transition-colors"
              >
                <span>Explore 4-Stage Process</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/custom-order"
                className="inline-flex items-center gap-2 font-inter font-medium text-[11.5px] uppercase tracking-[1.6px] text-[#D6B48F] hover:text-[#FDFCFB] py-2 transition-colors"
              >
                Commission Bespoke Piece
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden border border-[#C9A47B]/40 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
              <img
                src={BENCH_HERO_URL}
                alt="Master goldsmith wooden bench with ring blueprint sketch, solid 14K gold castings, and finished solitaires"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Interactive 4-Stage Crafting Stepper */}
      <section
        id="bench-process"
        className="w-full bg-[#FDFCFB] py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E5DCD2] mb-8">
            <div>
              <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#182C25] mb-2.5">
                <span className="w-5 h-[1px] bg-[#C9A47B]" aria-hidden="true" />
                Bench-to-Box Discipline
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#161210] leading-[1.1]">
                Four Stages Behind Every Ring &amp; Bracelet
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-inter text-[11.5px] uppercase tracking-[1.4px] text-[#5C4E47]">
                Stage <strong className="text-[#182C25]">0{activeStageIdx + 1}</strong> / 04
              </span>
              <button
                type="button"
                onClick={() => handleStageStep(-1)}
                aria-label="Previous craft stage"
                className="w-9 h-9 border border-[#DFD3C3] hover:border-[#182C25] hover:bg-[#182C25] hover:text-[#FDFCFB] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleStageStep(1)}
                aria-label="Next craft stage"
                className="w-9 h-9 border border-[#DFD3C3] hover:border-[#182C25] hover:bg-[#182C25] hover:text-[#FDFCFB] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Stage Tabs */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-7"
            role="tablist"
            aria-label="Atelier crafting stages"
          >
            {ATELIER_STAGES.map((stage, idx) => {
              const isSelected = idx === activeStageIdx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`text-left p-5 border transition-colors ${
                    isSelected
                      ? "bg-[#182C25] border-[#182C25] text-[#FDFCFB] shadow-[0_10px_28px_rgba(24,44,37,0.14)]"
                      : "bg-[#F7F3EE] border-[#DFD3C3] text-[#161210] hover:border-[#182C25]"
                  }`}
                >
                  <span
                    className={`block font-inter text-[10px] uppercase tracking-[1.8px] mb-1.5 ${
                      isSelected ? "text-[#D6B48F]" : "text-[#9A744D]"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span className="block font-cormorant text-[22px] font-normal leading-snug">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Feature Panel */}
          <div className="bg-[#EFE8DF] border border-[#DFD3C3] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-7 sm:p-10 xl:p-12 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center px-3.5 py-1.5 bg-[#182C25] border border-[#C9A47B]/40 font-inter text-[10.5px] text-[#D6B48F] font-medium tracking-[1.4px] uppercase mb-5">
                  {currentStage.tolerance}
                </div>
                <h3 className="font-cormorant font-normal text-[30px] sm:text-[38px] text-[#161210] leading-[1.14] mb-4">
                  {currentStage.headline}
                </h3>
                <p className="font-inter font-light text-[14.5px] sm:text-[15.5px] text-[#4A3E38] leading-[1.8] mb-7">
                  {currentStage.summary}
                </p>
              </div>

              <div className="border-t border-[#DFD3C3] pt-5 space-y-3">
                {currentStage.highlights.map((pt) => (
                  <div
                    key={pt}
                    className="flex items-start gap-2.5 font-inter text-[13.5px] text-[#161210]"
                  >
                    <Check className="w-4 h-4 text-[#182C25] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#161210] border-t lg:border-t-0 lg:border-l border-[#DFD3C3] relative min-h-[340px] lg:min-h-[430px]">
              {ATELIER_STAGES.map((stage, idx) => (
                <img
                  key={stage.step}
                  src={stage.image}
                  alt={stage.imageAlt}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                    idx === activeStageIdx ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Warm Travertine Engineering Anatomy Gallery */}
      <section className="w-full bg-[#EFE8DF] border-y border-[#DFD3C3] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          {/* Staggered Visual Pair */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7 aspect-[3/4] overflow-hidden border border-[#DFD3C3] bg-[#FDFCFB]">
              <img
                src={FINISHED_ARTISTRY_URL}
                alt="14K gold emerald-cut ring, delicate halo huggie drops, and eternity band on sculpted stone"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-5 space-y-4">
              <div className="aspect-square overflow-hidden border border-[#DFD3C3] bg-[#FDFCFB]">
                <img
                  src={SETTING_MACRO_URL}
                  alt="Macro prong basket and micro-pavé shoulder craftsmanship"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-[#182C25] border border-[#C9A47B]/40 p-4 sm:p-5 text-[#FDFCFB]">
                <p className="font-inter text-[10px] uppercase tracking-[1.6px] text-[#D6B48F]">
                  Wearability Standard
                </p>
                <p className="font-cormorant italic text-[18px] text-[#FDFCFB] mt-1 leading-snug">
                  Built for 365-day US daily wear &mdash; never showcase-only fragile.
                </p>
              </div>
            </div>
          </div>

          {/* Right Engineering Details */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#182C25] mb-3">
              <span className="w-5 h-[1px] bg-[#9A744D]" aria-hidden="true" />
              Setting Engineering
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#161210] leading-[1.1] mb-8">
              Four Details You Notice Months After Unboxing
            </h2>

            <div className="space-y-5">
              {ENGINEERING_DETAILS.map((item) => (
                <div
                  key={item.num}
                  className="bg-[#FDFCFB] border border-[#DFD3C3] p-5 sm:p-6 flex items-start gap-5"
                >
                  <span className="font-cormorant italic text-[28px] text-[#182C25] leading-none shrink-0 mt-0.5">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-cormorant text-[24px] text-[#161210] font-normal mb-1.5">
                      {item.title}
                    </h3>
                    <p className="font-inter font-light text-[13.5px] text-[#5C4E47] leading-[1.72]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full-Width Atelier Emerald Materials + Interactive Alloy Explorer + Closing Band */}
      <section className="w-full bg-[#182C25] text-[#FDFCFB] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#D6B48F] mb-2.5">
                <span className="w-5 h-[1px] bg-[#D6B48F]" aria-hidden="true" />
                Materials &amp; Standards
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#FDFCFB] leading-tight">
                Certified From Alloy to Center Stone
              </h2>
            </div>
            <p className="font-inter font-light text-[14px] text-[#D8D0C8] max-w-md">
              Inspect our recycled precious alloys below or verify the IGI/GIA certification attached to every stone.
            </p>
          </div>

          {/* Interactive Precious Metal Alloy Selector */}
          <div className="bg-[#11211B] border border-[#C9A47B]/40 p-6 sm:p-8 mb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Precious metal alloys">
                {METAL_ALLOY_PROFILES.map((metal) => {
                  const active = metal.id === activeMetalId;
                  return (
                    <button
                      key={metal.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveMetalId(metal.id)}
                      className={`inline-flex items-center gap-2.5 px-4 py-2.5 border font-inter text-[11px] uppercase tracking-[1.4px] transition-colors ${
                        active
                          ? "bg-[#FDFCFB] text-[#161210] border-[#FDFCFB] font-medium"
                          : "bg-[#182C25] text-[#EAE4DC] border-white/20 hover:border-[#D6B48F]"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: metal.swatch }}
                      />
                      <span>{metal.name}</span>
                    </button>
                  );
                })}
              </div>

              <div>
                <span className="font-inter text-[10.5px] uppercase tracking-[1.8px] text-[#D6B48F] block mb-1">
                  {currentMetal.purity} &bull; {currentMetal.character}
                </span>
                <h3 className="font-cormorant text-[30px] sm:text-[34px] text-[#FDFCFB] font-normal">
                  {currentMetal.name}
                </h3>
                <p className="font-inter font-light text-[14px] text-[#D8D0C8] leading-[1.78] mt-2">
                  {currentMetal.note}
                </p>
                <p className="font-inter text-[12px] text-[#D6B48F] mt-3">
                  Recommended Pairing: {currentMetal.pairing}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[16/10] overflow-hidden border border-[#C9A47B]/35">
                <img
                  src={METAL_ALLOYS_URL}
                  alt="14K Yellow, White, Rose Gold and 950 Platinum ring bands"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 3 Architectural Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {MATERIAL_PILLARS.map((col) => {
              const Icon = col.icon;
              return (
                <div
                  key={col.title}
                  className="bg-[#11211B] border border-[#C9A47B]/30 p-7"
                >
                  <div className="w-10 h-10 bg-[#182C25] border border-[#C9A47B]/40 flex items-center justify-center mb-5">
                    <Icon className="w-4 h-4 text-[#D6B48F] stroke-[1.6]" />
                  </div>
                  <p className="font-inter text-[10px] uppercase tracking-[1.8px] text-[#D6B48F] font-medium mb-1">
                    {col.eyebrow}
                  </p>
                  <h3 className="font-cormorant text-[25px] text-[#FDFCFB] font-normal mb-4">
                    {col.title}
                  </h3>
                  <ul className="space-y-2.5 font-inter font-light text-[13px] text-[#EAE4DC]">
                    {col.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#D6B48F] shrink-0 mt-1" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Crisp Porcelain Invitation Strip Above Dark Footer */}
          <div className="bg-[#FDFCFB] text-[#161210] border border-[#DFD3C3] px-6 py-7 sm:px-9 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="hidden sm:flex w-12 h-12 bg-[#182C25] text-[#D6B48F] items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 stroke-[1.5]" />
              </div>
              <div>
                <h3 className="font-cormorant text-[28px] sm:text-[30px] text-[#161210] leading-tight">
                  Ready to inspect our craftsmanship in person?
                </h3>
                <p className="font-inter font-light text-[13px] text-[#5C4E47] mt-1">
                  Every US order ships insured via FedEx® with a 30-day complimentary return window.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 bg-[#182C25] text-[#FDFCFB] hover:bg-[#161210] font-inter font-medium text-[11.5px] uppercase tracking-[1.8px] px-7 py-4 transition-colors"
              >
                <span>Shop Fine Jewelry</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D6B48F]" />
              </Link>
              <Link
                href="/certificate"
                className="inline-flex items-center justify-center border border-[#182C25] text-[#182C25] hover:bg-[#182C25] hover:text-[#FDFCFB] font-inter font-medium text-[11.5px] uppercase tracking-[1.8px] px-7 py-4 transition-colors"
              >
                Explore IGI Certificates
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
