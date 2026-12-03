"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Ruler, ShieldCheck, Layers, Award } from "lucide-react";

const BENCH_HERO_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/craft-goldsmith-bench.jpg";

const SETTING_MACRO_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/craft-setting-macro.jpg";

const FINISHED_ARTISTRY_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/craft-finished-artistry.jpg";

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
      "We cast using solid recycled 14K & 18K gold alloys and 950 platinum—never brass cores, never heavy electroplating, and never porous hollow shanks. Raw castings are sprue-trimmed and annealed by hand.",
    highlights: [
      "Vacuum-cast density for enduring structural strength",
      "Hypoallergenic, 100% nickel-free gold alloys",
      "US quarter-size precision from Size 3 to Size 11",
    ],
    image: SETTING_MACRO_URL,
    imageAlt: "14K yellow gold diamond setting macro showing mirror inner finish",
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
    image: BENCH_HERO_URL,
    imageAlt: "Bench jeweler tools and finished 14K gold diamond solitaires",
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
    text: "Tapered tips hug the diamond girdle flush—protecting corners on emerald, oval, and radiant cuts while preserving clean sightlines.",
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

const MATERIAL_PILLARS = [
  {
    icon: Layers,
    eyebrow: "Alloys & Purity",
    title: "Solid 14K, 18K & 950 Platinum",
    points: [
      "Warm Champagne 14K & 18K Yellow Gold",
      "Crisp Rhodium-Finished 14K White Gold",
      "Soft Romantic 14K Rose Gold & 950 Platinum",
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
  const currentStage = ATELIER_STAGES[activeStageIdx] || ATELIER_STAGES[0];

  return (
    <>
      {/* 1. Asymmetric 60/40 Espresso Atelier Hero */}
      <section className="w-full bg-[#3A2D27] text-[#FDFCFB] py-16 md:py-24 px-6 sm:px-10 lg:px-12 border-b border-[#4E3D35]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="w-7 h-[1px] bg-[#CFA886]" />
              <span className="font-inter font-medium text-[11px] tracking-[2.5px] uppercase text-[#CFA886]">
                Inside the Atelier
              </span>
            </div>

            <h1 className="font-cormorant font-normal text-[42px] sm:text-[54px] lg:text-[60px] text-[#FDFCFB] leading-[1.06]">
              Where Precision
              <span className="block italic text-[#CFA886]">Meets Warmth.</span>
            </h1>

            <p className="font-inter font-light text-[15px] text-[#E8DFD8]/85 leading-[1.85] mt-6">
              True craft isn’t noisy. You feel it in the glide of a comfort-fit interior band, the quiet click of an articulated bracelet clasp, and the way a hand-set diamond catches morning light across your desk.
            </p>

            <div className="mt-8 pt-7 border-t border-[#FDFCFB]/15 grid grid-cols-2 gap-6">
              <div>
                <p className="font-cormorant text-[28px] text-[#CFA886] leading-none">
                  0.05 mm
                </p>
                <p className="font-inter font-light text-[12px] text-[#E8DFD8]/70 mt-1.5">
                  CAD Seat Calibration
                </p>
              </div>
              <div>
                <p className="font-cormorant text-[28px] text-[#CFA886] leading-none">
                  10x Loupe
                </p>
                <p className="font-inter font-light text-[12px] text-[#E8DFD8]/70 mt-1.5">
                  Microscopic Stone Release
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <a
                href="#bench-process"
                className="inline-flex items-center justify-center bg-[#FDFCFB] text-[#3A2D27] hover:bg-[#F5EFEB] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Explore the 4-Stage Process
              </a>
              <Link
                href="/custom-order"
                className="inline-flex items-center gap-2 font-inter font-medium text-[12px] uppercase tracking-[1.6px] text-[#CFA886] hover:text-[#FDFCFB] py-2 transition-colors"
              >
                Commission Bespoke Piece
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden rounded-[8px] border border-[#CFA886]/25 shadow-[0_24px_60px_rgba(0,0,0,0.32)]">
              <img
                src={BENCH_HERO_URL}
                alt="Master goldsmith wooden bench with ring blueprint sketch, solid 14K gold castings, and finished solitaires"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive 4-Stage Crafting Process Stepper */}
      <section
        id="bench-process"
        className="w-full bg-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2.5">
                Bench-to-Box Discipline
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#3A2D27] leading-[1.12]">
                Four Stages Behind Every Ring &amp; Bracelet
              </h2>
            </div>
            <p className="font-inter font-light text-[13px] text-[#3A2D27]/70 max-w-sm">
              Select a crafting stage below to inspect the tolerances, materials, and finishing steps inside our studio.
            </p>
          </div>

          {/* Interactive Stage Tabs */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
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
                  className={`text-left p-5 rounded-[6px] border transition-all ${
                    isSelected
                      ? "bg-[#3A2D27] border-[#3A2D27] text-[#FDFCFB] shadow-[0_8px_24px_rgba(58,45,39,0.12)]"
                      : "bg-[#F5EFEB]/70 border-[#E8DFD8] text-[#3A2D27] hover:border-[#CFA886]"
                  }`}
                >
                  <span
                    className={`block font-inter text-[10px] uppercase tracking-[1.8px] mb-1.5 ${
                      isSelected ? "text-[#CFA886]" : "text-[#9E7652]"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span className="block font-cormorant text-[21px] font-normal leading-snug">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Feature Panel */}
          <div className="bg-[#F5EFEB] border border-[#E8DFD8] rounded-[8px] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] font-inter text-[11px] text-[#9E7652] font-medium tracking-[0.8px] uppercase mb-5">
                  {currentStage.tolerance}
                </div>
                <h3 className="font-cormorant font-normal text-[30px] sm:text-[36px] text-[#3A2D27] leading-[1.18] mb-4">
                  {currentStage.headline}
                </h3>
                <p className="font-inter font-light text-[15px] text-[#3A2D27]/80 leading-[1.85] mb-7">
                  {currentStage.summary}
                </p>
              </div>

              <div className="border-t border-[#E8DFD8] pt-6 space-y-3">
                {currentStage.highlights.map((pt) => (
                  <div
                    key={pt}
                    className="flex items-start gap-2.5 font-inter text-[14px] text-[#3A2D27]/85"
                  >
                    <Check className="w-4 h-4 text-[#9E7652] shrink-0 mt-1" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#FDFCFB] border-t lg:border-t-0 lg:border-l border-[#E8DFD8]">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px] w-full overflow-hidden">
                <img
                  src={currentStage.image}
                  alt={currentStage.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Engineering Anatomy Gallery (Macro Setting + Editorial Artistry Pair) */}
      <section className="w-full bg-[#F5EFEB] border-y border-[#E8DFD8] py-20 md:py-24 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Staggered Architectural Visual Pair */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7 aspect-[3/4] overflow-hidden rounded-[6px] border border-[#E8DFD8] bg-[#FDFCFB] shadow-[0_14px_36px_rgba(58,45,39,0.08)]">
              <img
                src={FINISHED_ARTISTRY_URL}
                alt="14K gold emerald-cut ring, delicate halo huggie drops, and eternity band on sculpted stone"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-5 space-y-4">
              <div className="aspect-square overflow-hidden rounded-[6px] border border-[#E8DFD8] bg-[#FDFCFB] shadow-[0_12px_28px_rgba(58,45,39,0.08)]">
                <img
                  src={SETTING_MACRO_URL}
                  alt="Macro prong basket and micro-pavé shoulder craftsmanship"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[6px] p-4">
                <p className="font-inter text-[10px] uppercase tracking-[1.6px] text-[#9E7652]">
                  Wearability Standard
                </p>
                <p className="font-cormorant italic text-[17px] text-[#3A2D27] mt-1">
                  Built for 365-day US daily wear—never delicate showcase-only fragile.
                </p>
              </div>
            </div>
          </div>

          {/* Right Engineering Details */}
          <div className="lg:col-span-6">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-3">
              Setting Engineering
            </span>
            <h2 className="font-cormorant font-normal text-[34px] sm:text-[42px] text-[#3A2D27] leading-[1.12] mb-8">
              Four Details You Notice Months After Unboxing
            </h2>

            <div className="space-y-6">
              {ENGINEERING_DETAILS.map((item) => (
                <div
                  key={item.num}
                  className="flex items-start gap-5 pb-6 border-b border-[#E8DFD8] last:border-b-0 last:pb-0"
                >
                  <span className="font-cormorant italic text-[24px] text-[#CFA886] leading-none shrink-0 mt-1">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-cormorant text-[22px] text-[#3A2D27] font-normal mb-1.5">
                      {item.title}
                    </h3>
                    <p className="font-inter font-light text-[14px] text-[#3A2D27]/78 leading-[1.75]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Material & Certification Matrix + Closing Action Row */}
      <section className="w-full bg-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-3">
              Materials &amp; Standards
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[42px] text-[#3A2D27] leading-tight">
              Certified From Alloy to Center Stone
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-16">
            {MATERIAL_PILLARS.map((col) => {
              const Icon = col.icon;
              return (
                <div
                  key={col.title}
                  className="bg-[#F5EFEB]/75 border border-[#E8DFD8] rounded-[8px] p-8"
                >
                  <div className="w-11 h-11 rounded-full bg-[#FDFCFB] border border-[#CFA886]/50 flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5 text-[#9E7652] stroke-[1.5]" />
                  </div>
                  <p className="font-inter text-[10px] uppercase tracking-[1.8px] text-[#9E7652] font-medium mb-1">
                    {col.eyebrow}
                  </p>
                  <h3 className="font-cormorant text-[25px] text-[#3A2D27] font-normal mb-5">
                    {col.title}
                  </h3>
                  <ul className="space-y-2.5 font-inter font-light text-[13px] text-[#3A2D27]/80">
                    {col.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#9E7652] shrink-0 mt-1" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Slim Clean Invitation Strip Right Above Footer */}
          <div className="bg-[#F5EFEB] border border-[#E8DFD8] rounded-[8px] px-7 py-8 sm:px-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="hidden sm:flex w-12 h-12 rounded-full bg-[#3A2D27] text-[#CFA886] items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 stroke-[1.5]" />
              </div>
              <div>
                <h3 className="font-cormorant text-[26px] sm:text-[28px] text-[#3A2D27] leading-tight">
                  Ready to inspect our craftsmanship in person?
                </h3>
                <p className="font-inter font-light text-[13px] text-[#3A2D27]/70 mt-1">
                  Every US order ships insured via FedEx® with a 30-day complimentary return window.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Shop Fine Jewelry
              </Link>
              <Link
                href="/certificate"
                className="inline-flex items-center justify-center border border-[#3A2D27] text-[#3A2D27] hover:bg-[#3A2D27] hover:text-[#FDFCFB] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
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
