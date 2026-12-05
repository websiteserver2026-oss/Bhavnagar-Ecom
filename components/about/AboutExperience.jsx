"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Gem, ShieldCheck, Compass } from "lucide-react";

const SUPABASE_IMG_BASE =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images";

const PROOF_STRIP = [
  { figure: "100%", label: "IGI & GIA Graded Diamonds" },
  { figure: "DEF–F / VS+", label: "Top-Tier Cut & Color Spec" },
  { figure: "14K & 18K", label: "Recycled Solid Gold & 950 Platinum" },
  { figure: "Insured FedEx®", label: "US Delivery & 30-Day Returns" },
];

const CRAFT_STAGES = [
  {
    num: "01",
    title: "Carbon Synthesis",
    tag: "Above-Ground Growth",
    summary:
      "Pure diamond crystals are grown via controlled CVD & HPHT chambers — atomically, optically, and physically identical to mined diamonds (10/10 Mohs hardness).",
    metric: "100% Real Carbon Lattice",
    image: `${SUPABASE_IMG_BASE}/editorial/why-diamond-macro.jpg`,
    alt: "Macro optical fire of a precision-cut lab-grown diamond",
  },
  {
    num: "02",
    title: "Cutting & Certification",
    tag: "Master Faceting",
    summary:
      "Master diamond cutters in Surat facet every stone for maximum light return before independent IGI or GIA gemologists laser-inscribe the girdle with its report number.",
    metric: "Laser-Inscribed IGI / GIA Report",
    image: `${SUPABASE_IMG_BASE}/editorial/cert-girdle-loupe.jpg`,
    alt: "Gemologist inspecting laser girdle inscription through a precision loupe",
  },
  {
    num: "03",
    title: "Solid Gold Casting",
    tag: "Recycled Precious Metal",
    summary:
      "Your band, basket, and prongs are cast to order in hallmarked solid recycled 14K Gold, 18K Gold, or 950 Platinum — never plated brass or hollow shell structures.",
    metric: "Made-to-Order US Sizing (3–10)",
    image: `${SUPABASE_IMG_BASE}/editorial/craft-goldsmith-bench.jpg`,
    alt: "Goldsmith crafting a solid gold engagement mounting at the workbench",
  },
  {
    num: "04",
    title: "10x Loupe Audit",
    tag: "Final Quality Sign-Off",
    summary:
      "Every claw seat, micro-pavé collar, and tennis clasp is verified under 10x magnification before velvet presentation boxing and insured FedEx® Priority delivery.",
    metric: "Insured US Doorstep Arrival",
    image: `${SUPABASE_IMG_BASE}/editorial/about-atelier-story.jpg`,
    alt: "Master atelier workbench with finished oval diamond solitaire and brass loupe",
  },
];

const STANDARDS = [
  {
    num: "01",
    title: "Atomically Real Diamonds",
    description:
      "Grown above ground with identical optical fire, brilliance, and hardness to mined stones — paired with an independent laser-inscribed IGI or GIA grading report.",
  },
  {
    num: "02",
    title: "Solid Precious Metals Only",
    description:
      "Every band, post, and clasp is crafted from hallmarked solid recycled 14K Gold, 18K Gold, or 950 Platinum built to wear every day without tarnishing or peeling.",
  },
  {
    num: "03",
    title: "Inspected at 10x Magnification",
    description:
      "From fluid shared-prong tennis bracelets to flush-sitting bridal sets, master setters verify stone seat alignment and metal mirror polish before dispatch.",
  },
  {
    num: "04",
    title: "Direct US Collector Concierge",
    description:
      "Skip traditional mall markups. Receive guided ring sizing, bespoke CAD previews, complimentary US FedEx® signature shipping, and easy 30-day returns.",
  },
];

export default function AboutExperience() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const currentStage = CRAFT_STAGES[activeStageIdx] || CRAFT_STAGES[0];

  return (
    <>
      {/* 1. Full-Width Warm Travertine Dual-Image Editorial Masthead */}
      <section className="w-full bg-[#EFE8DF] border-b border-[#DFD3C3] py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2.5 bg-[#182C25] border border-[#C9A47B]/40 px-3.5 py-1.5 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6B48F]" aria-hidden="true" />
              <span className="font-inter font-medium text-[10.5px] tracking-[2.2px] uppercase text-[#D6B48F]">
                Blush &amp; Brilliance &bull; Fine Jewelry House
              </span>
            </div>

            <h1 className="font-cormorant font-normal text-[42px] sm:text-[54px] lg:text-[62px] text-[#161210] leading-[1.05] tracking-tight">
              Fine Diamonds,
              <span className="block italic text-[#7A5B47]">
                Reimagined for Today.
              </span>
            </h1>

            <p className="font-inter font-light text-[15px] sm:text-[16px] text-[#4A3E38] leading-[1.8] mt-5 max-w-2xl">
              We craft IGI and GIA-certified lab-grown diamond engagement rings and everyday fine jewelry in solid 14K &amp; 18K gold — connecting collectors across the United States directly with master diamond cutters, minus the traditional showroom markup.
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-5 mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 bg-[#182C25] text-[#FDFCFB] hover:bg-[#161210] font-inter font-medium text-[11.5px] tracking-[1.8px] uppercase px-7 py-4 transition-colors"
              >
                <span>Explore Fine Jewelry</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D6B48F]" />
              </Link>
              <a
                href="#atelier-journey"
                className="inline-flex items-center gap-2 font-inter font-medium text-[11.5px] tracking-[1.6px] uppercase text-[#161210] hover:text-[#182C25] transition-colors py-2 border-b border-[#161210]/40 hover:border-[#182C25]"
              >
                Explore 4-Stage Craft Journey
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Dual Lookbook Composition */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative">
            <div className="relative sm:pl-6 lg:pl-8">
              <div className="relative aspect-[4/3] sm:aspect-[5/4] max-h-[560px] w-full overflow-hidden border border-[#C9A47B]/40 bg-[#161210]">
                <img
                  src={`${SUPABASE_IMG_BASE}/editorial/about-us-editorial-wear.jpg`}
                  alt="Editorial lookbook featuring oval lab-grown diamond solitaire ring, eternity band, and 14K gold tennis bracelet"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161210]/65 via-transparent to-transparent" />

                <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 bg-[#FDFCFB]/95 backdrop-blur-sm border border-[#DFD3C3] px-4 py-2.5">
                  <p className="font-inter text-[10px] tracking-[1.8px] uppercase text-[#182C25] font-semibold">
                    Modern Collector Edit
                  </p>
                  <p className="font-cormorant italic text-[17px] text-[#161210] mt-0.5">
                    14K Solid Gold &bull; IGI &amp; GIA Certified
                  </p>
                </div>
              </div>

              {/* Secondary Inset Craft Close-Up */}
              <div className="hidden sm:block sm:w-[38%] sm:absolute sm:-bottom-6 sm:left-0 bg-[#182C25] border border-[#C9A47B]/50 p-2 shadow-xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={`${SUPABASE_IMG_BASE}/editorial/craft-setting-macro.jpg`}
                    alt="Microscope setting precision on solid gold diamond prongs"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-inter text-[9.5px] uppercase tracking-[1.5px] text-[#D6B48F] text-center pt-2 pb-0.5">
                  Hand-Set Architecture
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Atelier Emerald Proof Strip */}
      <section className="w-full bg-[#182C25] text-[#FDFCFB] border-b border-[#C9A47B]/35 px-4 sm:px-6 lg:px-8">
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {PROOF_STRIP.map((item) => (
            <div key={item.figure} className="px-4 py-6 sm:px-6 lg:py-7 text-left">
              <p className="font-cormorant text-[28px] sm:text-[34px] font-normal text-[#D6B48F] leading-none">
                {item.figure}
              </p>
              <p className="font-inter font-light text-[12px] tracking-[0.4px] text-[#EAE4DC] mt-2">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Full-Width Atelier Noir Origin & Interactive 4-Stage Craft Journey */}
      <section
        id="atelier-journey"
        className="w-full bg-[#161210] text-[#FDFCFB] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#C9A47B]/25"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          {/* Left Synced Photography Stage */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] lg:aspect-square overflow-hidden border border-[#C9A47B]/40 bg-[#1F1A17]">
              {CRAFT_STAGES.map((stage, idx) => (
                <img
                  key={stage.num}
                  src={stage.image}
                  alt={stage.alt}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                    idx === activeStageIdx
                      ? "opacity-100 scale-100 z-10"
                      : "opacity-0 scale-105 z-0 pointer-events-none"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#161210]/85 via-transparent to-transparent z-10 pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 bg-[#182C25]/95 backdrop-blur-sm border border-[#C9A47B]/45 px-4 py-3">
                <div>
                  <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-[#D6B48F] block">
                    Stage {currentStage.num} &bull; {currentStage.tag}
                  </span>
                  <span className="font-cormorant text-[22px] text-[#FDFCFB] leading-tight">
                    {currentStage.metric}
                  </span>
                </div>
                <Gem className="w-5 h-5 text-[#D6B48F] shrink-0" />
              </div>
            </div>
          </div>

          {/* Right Origin Narrative + Clickable 4-Stage Switcher + Markup Comparison */}
          <div className="lg:col-span-7">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#D6B48F] block mb-3">
              Origin &amp; Interactive Studio Process
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[46px] text-[#FDFCFB] leading-[1.08]">
              Cut at the Source.
              <span className="block italic text-[#D6B48F]">
                Delivered Direct Across the US.
              </span>
            </h2>

            <p className="font-inter font-light text-[14.5px] sm:text-[15.5px] text-[#D8CFC6] leading-[1.78] mt-4">
              Most luxury jewelry passes through brokers, wholesalers, importers, and mall leases before ever touching your hand. Our studio casts solid 14K/18K gold mountings directly beside master diamond cutters in Surat and ships insured nationwide — giving US collectors larger carat presence and certified clarity at honest studio pricing.
            </p>

            {/* Interactive 4-Stage Tab Selector */}
            <div className="mt-7">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4" role="tablist" aria-label="Atelier craft stages">
                {CRAFT_STAGES.map((stage, idx) => {
                  const active = idx === activeStageIdx;
                  return (
                    <button
                      key={stage.num}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveStageIdx(idx)}
                      className={`p-3 text-left border transition-colors ${
                        active
                          ? "bg-[#182C25] border-[#D6B48F] text-[#FDFCFB]"
                          : "bg-white/[0.04] border-white/15 text-[#CFC7BE] hover:border-[#C9A47B]/60"
                      }`}
                    >
                      <span
                        className={`font-cormorant text-[18px] block leading-none mb-1 ${
                          active ? "text-[#D6B48F]" : "text-[#9A744D]"
                        }`}
                      >
                        {stage.num}
                      </span>
                      <span className="font-inter text-[11px] font-medium uppercase tracking-[1px] block truncate">
                        {stage.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#1F1A17] border border-white/15 p-5">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="font-cormorant text-[25px] text-[#FDFCFB] font-normal">
                    {currentStage.num}. {currentStage.title}
                  </h3>
                  <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-[#D6B48F]">
                    {currentStage.tag}
                  </span>
                </div>
                <p className="font-inter font-light text-[13.5px] text-[#D8CFC6] leading-[1.7]">
                  {currentStage.summary}
                </p>
              </div>
            </div>

            {/* Markup Comparison Ledger */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white/[0.03] border border-white/10 p-5">
                <p className="font-inter text-[10px] tracking-[1.8px] uppercase text-[#B8ADA3] mb-1.5">
                  Traditional Retail Chain
                </p>
                <p className="font-cormorant text-[22px] text-[#EAE4DC] mb-1.5">
                  4–5 Middlemen Markups
                </p>
                <p className="font-inter font-light text-[12px] text-[#B8ADA3] leading-relaxed">
                  Brokers, showroom leases, and tiered retail margins inflate prices without improving diamond quality.
                </p>
              </div>

              <div className="bg-[#182C25] border border-[#C9A47B]/50 p-5">
                <p className="font-inter text-[10px] tracking-[1.8px] uppercase text-[#D6B48F] mb-1.5">
                  Blush &amp; Brilliance Direct
                </p>
                <p className="font-cormorant text-[22px] text-[#FDFCFB] mb-1.5">
                  Atelier-to-Collector Direct
                </p>
                <p className="font-inter font-light text-[12px] text-[#EAE4DC] leading-relaxed">
                  IGI-certified DEF/VS+ lab diamonds set at our master bench and delivered insured via FedEx® across the US.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full-Width Porcelain Ivory Craftsmanship Benchmarks */}
      <section className="w-full bg-[#FDFCFB] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#182C25] mb-3">
              <span className="w-5 h-[1px] bg-[#C9A47B]" aria-hidden="true" />
              Craftsmanship Benchmarks
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#161210] leading-[1.1]">
              The Details Collectors Notice First.
            </h2>
            <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#5C4E47] leading-[1.78] mt-4">
              Every mounting balances effortless comfort with fine-jewelry precision — engineered to stack cleanly, hold light smoothly, and stay luminous decade after decade.
            </p>

            <div className="mt-6 pt-5 border-t border-[#E5DCD2] space-y-2.5">
              <div className="flex items-center gap-2.5 font-inter text-[13px] text-[#161210]">
                <Check className="w-4 h-4 text-[#182C25] shrink-0" />
                <span>Independent IGI &amp; GIA Laser Inscription</span>
              </div>
              <div className="flex items-center gap-2.5 font-inter text-[13px] text-[#161210]">
                <Check className="w-4 h-4 text-[#182C25] shrink-0" />
                <span>Complimentary US Signature FedEx® Shipping</span>
              </div>
              <div className="flex items-center gap-2.5 font-inter text-[13px] text-[#161210]">
                <Check className="w-4 h-4 text-[#182C25] shrink-0" />
                <span>Complimentary 30-Day US Returns &amp; Warranty</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-5 mt-7">
              <Link
                href="/certificate"
                className="inline-flex items-center gap-1.5 font-inter font-medium text-[11px] uppercase tracking-[1.6px] text-[#182C25] hover:text-[#9A744D] border-b border-[#182C25]/40 pb-1 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Certification Standards
              </Link>
              <Link
                href="/our-craft"
                className="inline-flex items-center gap-1.5 font-inter font-medium text-[11px] uppercase tracking-[1.6px] text-[#161210] hover:text-[#182C25] border-b border-[#161210]/30 pb-1 transition-colors"
              >
                Our Craft Studio
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#DFD3C3]">
            {STANDARDS.map((item) => (
              <div
                key={item.num}
                className="p-7 sm:p-10 border-r border-b border-[#DFD3C3] bg-[#FDFCFB] hover:bg-[#F7F3EE] transition-colors"
              >
                <span className="font-cormorant italic text-[30px] text-[#182C25] leading-none block mb-3.5">
                  {item.num}
                </span>
                <h3 className="font-cormorant text-[26px] text-[#161210] font-normal mb-2.5">
                  {item.title}
                </h3>
                <p className="font-inter font-light text-[14px] text-[#5C4E47] leading-[1.75]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Full-Width Warm Travertine Closing Atelier Suite */}
      <section className="w-full bg-[#EFE8DF] border-t border-[#DFD3C3] py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="w-full bg-[#FDFCFB] border border-[#DFD3C3] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          <div className="lg:col-span-7 p-7 sm:p-12 lg:p-14 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-[#182C25] mb-3">
              <Compass className="w-4 h-4" />
              <span className="font-inter font-medium text-[11px] tracking-[2.2px] uppercase">
                Ready When You Are
              </span>
            </div>
            <h2 className="font-cormorant font-normal text-[32px] sm:text-[42px] text-[#161210] leading-[1.12]">
              Designed to Be Worn Every Day &mdash; Not Locked in a Safe.
            </h2>
            <p className="font-inter font-light text-[14.5px] sm:text-[15.5px] text-[#5C4E47] leading-[1.78] mt-3.5 max-w-2xl">
              Browse ready-to-craft solitaires, diamond studs, and tennis bracelets, or collaborate with our bespoke concierge on an original heirloom design.
            </p>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-12 bg-[#182C25] text-[#FDFCFB] border-t lg:border-t-0 lg:border-l border-[#C9A47B]/35 flex flex-col justify-center gap-3.5">
            <Link
              href="/shop"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#D6B48F] text-[#161210] hover:bg-white font-inter font-medium text-[11.5px] tracking-[1.8px] uppercase px-7 py-4 transition-colors"
            >
              <span>Shop All Fine Jewelry</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/custom-order"
              className="w-full inline-flex items-center justify-center border border-[#C9A47B]/50 text-[#FDFCFB] hover:bg-[#11211B] font-inter font-medium text-[11.5px] tracking-[1.8px] uppercase px-7 py-4 transition-colors"
            >
              Start a Custom Design
            </Link>
            <Link
              href="/contact"
              className="text-center font-inter text-[12px] text-[#D8D0C8] hover:text-[#D6B48F] pt-1.5 transition-colors"
            >
              Questions on carat, cut, or sizing? Speak with our Concierge &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
