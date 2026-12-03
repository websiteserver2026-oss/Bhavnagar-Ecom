"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Award, ShieldCheck, Truck, Layers } from "lucide-react";

const HERO_MACRO_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/why-diamond-macro.jpg";

const CRAFT_MACRO_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/why-craft-inspection.jpg";

const EVERYDAY_LUXURY_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/why-everyday-luxury.jpg";

const COMPARISON_ROWS = [
  { metric: "Crystal Structure", lab: "100% Pure Carbon Lattice", mined: "100% Pure Carbon Lattice" },
  { metric: "Mohs Hardness", lab: "10 / 10 (Identical Durability)", mined: "10 / 10" },
  { metric: "Refractive Index & Fire", lab: "2.417 Index / 0.044 Dispersion", mined: "2.417 Index / 0.044 Dispersion" },
  { metric: "Certification", lab: "Laser-Inscribed IGI & GIA", mined: "GIA / IGI" },
  { metric: "Carat Size Per Dollar", lab: "Up to 45–50% Larger Stone", mined: "Traditional Mining Premium" },
  { metric: "Origin", lab: "Controlled CVD & HPHT Studios", mined: "Earth Excavation" },
];

const BUDGET_TIERS = [
  {
    id: "tier-1500",
    budget: "$1,500",
    minedSpec: "0.55 – 0.65 ct · H Color · SI1",
    labSpec: "1.20 – 1.40 ct · E–F Color · VS1+",
    takeaway: "More than double the visual spread in crisp D–F/VS1 brilliance for everyday wear or an understated solitaire.",
  },
  {
    id: "tier-2500",
    budget: "$2,500",
    minedSpec: "0.85 – 1.00 ct · G–H Color · SI1",
    labSpec: "1.85 – 2.25 ct · E Color · VVS2–VS1",
    takeaway: "Stepping cleanly into the coveted 2-carat engagement range without stepping down in color or clarity.",
  },
  {
    id: "tier-4000",
    budget: "$4,000",
    minedSpec: "1.25 – 1.40 ct · G Color · VS2",
    labSpec: "2.75 – 3.25 ct · D–E Color · VVS2",
    takeaway: "High-color statement solitaire presence paired with solid 18K gold or platinum craftsmanship.",
  },
];

const SPEC_TABS = [
  {
    id: "diamond",
    code: "01",
    title: "Diamond Grading",
    subtitle: "Plain-English Stone Specifications",
    summary:
      "Every center stone and curated piece arrives with transparent grading specifications—never vague retail ranges or hidden inclusions.",
    facts: [
      { label: "Color Standard", value: "DEF (Colorless) to G–H" },
      { label: "Clarity Benchmark", value: "VVS2 – VS1+ Eye-Clean" },
      { label: "Cut & Symmetry", value: "Ideal / Excellent Proportions" },
      { label: "Verification", value: "Laser-Inscribed IGI / GIA Dossier" },
    ],
    icon: Award,
  },
  {
    id: "metal",
    code: "02",
    title: "Precious Metal Purity",
    subtitle: "Hallmarked Solid 14K, 18K & Platinum",
    summary:
      "Never gold-plated, never vermeil, and never hollowed out. We specify exact gold purity, band profile width, and finished metal weight before checkout.",
    facts: [
      { label: "Gold Alloys", value: "14K & 18K Yellow, White, Rose" },
      { label: "Platinum Option", value: "950 High-Density Platinum" },
      { label: "Skin Sensitivity", value: "100% Nickel-Free Craft" },
      { label: "Metal Transparency", value: "Clear Gram Weight & Stamp" },
    ],
    icon: Layers,
  },
  {
    id: "craft",
    code: "03",
    title: "Setting Architecture",
    subtitle: "Built for Everyday Comfort",
    summary:
      "Good design looks striking in a photograph; enduring design disappears comfortably onto your hand and stays balanced from morning coffee to black-tie evenings.",
    facts: [
      { label: "Prong Geometry", value: "Low-Snag Claw & Compass Tips" },
      { label: "Band Interior", value: "Comfort-Fit Contoured Inner Curve" },
      { label: "Flush Stacking", value: "Cathedral & Hidden Halo Profiles" },
      { label: "Quality Control", value: "10x Microscope Inspection" },
    ],
    icon: ShieldCheck,
  },
  {
    id: "concierge",
    code: "04",
    title: "US Collector Delivery",
    subtitle: "Clear Pricing Before & After Checkout",
    summary:
      "What you see in your bag is straightforward—complete delivery timelines, transparent US pricing, insured FedEx signature tracking, and dedicated human guidance.",
    facts: [
      { label: "US Shipping", value: "Complimentary Insured FedEx®" },
      { label: "Return Window", value: "30-Day Complimentary Returns" },
      { label: "Sizing Support", value: "US Sizes 3 – 11 + Quarter Sizes" },
      { label: "Human Concierge", value: "Direct WhatsApp & Email Desk" },
    ],
    icon: Truck,
  },
];

const QUALITY_CHECKS = [
  {
    num: "01",
    title: "Microscope Prong Seat Tension",
    detail: "Every pavé melee diamond and center stone seat is individually checked under 10x magnification for zero rattle or snag.",
  },
  {
    num: "02",
    title: "Gallery & Mirror Finish Polish",
    detail: "Underside galleries, basket bridges, and clasp hinges are hand-polished cleanly—not just visible top surfaces.",
  },
  {
    num: "03",
    title: "Report-to-Girdle Verification",
    detail: "Our gemologists verify that your diamond's laser girdle inscription matches its physical IGI or GIA grading dossier before dispatch.",
  },
  {
    num: "04",
    title: "Everyday Proportion Check",
    detail: "Stud backs sit flush against the earlobe, tennis bracelets drape without flipping, and bridal bands stack cleanly together.",
  },
];

export default function WhyLabGrownExperience() {
  const [selectedBudgetId, setSelectedBudgetId] = useState("tier-2500");
  const [activeSpecId, setActiveSpecId] = useState("diamond");

  const activeTier =
    BUDGET_TIERS.find((t) => t.id === selectedBudgetId) || BUDGET_TIERS[1];
  const activeSpec =
    SPEC_TABS.find((s) => s.id === activeSpecId) || SPEC_TABS[0];
  const ActiveSpecIcon = activeSpec.icon;

  return (
    <>
      {/* 1. Warm Cream Masthead + Widescreen Diamond Fire Hero */}
      <section className="w-full bg-[#F5EFEB] pt-12 pb-16 md:pt-16 md:pb-20 px-6 sm:px-10 lg:px-12 border-b border-[#E8DFD8]">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <span className="font-inter font-medium text-[11px] tracking-[2.5px] uppercase text-[#9E7652] block mb-4">
              Lab-Grown Diamonds &bull; Blush &amp; Brilliance
            </span>
            <h1 className="font-cormorant font-normal text-[40px] sm:text-[54px] lg:text-[62px] text-[#3A2D27] leading-[1.06] tracking-tight">
              Same Atom. Greater Carat.
              <span className="block italic text-[#9E7652]">
                Zero Earth Mining.
              </span>
            </h1>
            <p className="font-inter font-light text-[15px] sm:text-[16px] text-[#3A2D27]/80 leading-[1.8] mt-5 max-w-2xl mx-auto">
              Chemically, optically, and physically identical to mined diamonds—selected for top cut proportions, set in solid recycled 14K &amp; 18K gold, and explained clearly before you buy.
            </p>

            {/* Quick Section Navigation Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
              <a
                href="#the-science"
                className="px-4 py-2 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.4px] text-[#3A2D27] transition-colors"
              >
                01 Optical Science
              </a>
              <a
                href="#carat-value"
                className="px-4 py-2 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.4px] text-[#3A2D27] transition-colors"
              >
                02 Carat Value Tool
              </a>
              <a
                href="#spec-clarity"
                className="px-4 py-2 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.4px] text-[#3A2D27] transition-colors"
              >
                03 Spec Clarity
              </a>
              <a
                href="#quality-checks"
                className="px-4 py-2 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.4px] text-[#3A2D27] transition-colors"
              >
                04 10x Inspection
              </a>
            </div>
          </div>

          {/* Widescreen 16:9 Macro Banner Image */}
          <div className="mt-10 md:mt-12 rounded-[8px] overflow-hidden border border-[#E8DFD8] bg-[#3A2D27] shadow-[0_16px_44px_rgba(58,45,39,0.08)]">
            <div className="aspect-[16/9] max-h-[520px] w-full overflow-hidden">
              <img
                src={HERO_MACRO_URL}
                alt="Round brilliant, cushion, and radiant-cut lab-grown diamonds reflecting prismatic light on travertine and dark stone"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-[#FDFCFB] px-6 py-3.5 border-t border-[#E8DFD8] flex flex-wrap items-center justify-between gap-3 text-[11px] font-inter tracking-[1.5px] uppercase text-[#3A2D27]/70">
              <span>Refractive Index 2.417 &bull; Dispersion 0.044</span>
              <span>Type IIa Pure Carbon &bull; 10/10 Mohs Hardness</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dark Espresso Scientific Equivalence & Interactive Budget-to-Carat Value */}
      <section
        id="the-science"
        className="w-full bg-[#3A2D27] text-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Optical & Physical Side-by-Side Comparison */}
          <div className="lg:col-span-6">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#CFA886] block mb-3">
              Gemological Fact
            </span>
            <h2 className="font-cormorant font-normal text-[34px] sm:text-[42px] text-[#FDFCFB] leading-[1.12] mb-4">
              Why Gemologists Can’t Tell Them Apart With the Naked Eye
            </h2>
            <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#E8DFD8]/80 leading-[1.8] mb-8">
              A lab-grown diamond is not cubic zirconia or moissanite. Both mined and lab-grown stones share the exact same carbon-atom crystal lattice, thermal conductivity, and light refraction.
            </p>

            <div className="border border-[#FDFCFB]/15 rounded-[6px] overflow-hidden bg-[#FDFCFB]/[0.03]">
              <div className="grid grid-cols-12 bg-[#FDFCFB]/[0.06] px-5 py-3.5 text-[10px] font-inter font-semibold uppercase tracking-[1.8px] border-b border-[#FDFCFB]/10">
                <div className="col-span-4 text-[#E8DFD8]/70">Property</div>
                <div className="col-span-4 text-[#CFA886]">Lab-Grown</div>
                <div className="col-span-4 text-[#E8DFD8]/70">Mined</div>
              </div>
              <div className="divide-y divide-[#FDFCFB]/10">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.metric}
                    className="grid grid-cols-12 gap-2 px-5 py-3.5 text-[12px] sm:text-[13px] font-inter items-center"
                  >
                    <div className="col-span-4 text-[#FDFCFB] font-medium">
                      {row.metric}
                    </div>
                    <div className="col-span-4 text-[#CFA886] font-light">
                      {row.lab}
                    </div>
                    <div className="col-span-4 text-[#E8DFD8]/70 font-light">
                      {row.mined}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive Carat-for-Budget Explorer */}
          <div
            id="carat-value"
            className="lg:col-span-6 bg-[#FDFCFB] text-[#3A2D27] rounded-[8px] p-7 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.22)]"
          >
            <span className="font-inter font-medium text-[11px] tracking-[2.2px] uppercase text-[#9E7652] block mb-2">
              Interactive Budget Guide
            </span>
            <h3 className="font-cormorant font-normal text-[30px] sm:text-[34px] text-[#3A2D27] leading-tight">
              What Your Budget Buys
            </h3>
            <p className="font-inter font-light text-[13px] text-[#3A2D27]/70 mt-2 mb-6">
              Select an illustrative fine-jewelry budget to compare typical mined retail stone specs against Blush &amp; Brilliance lab-grown diamonds:
            </p>

            {/* Interactive Budget Pills */}
            <div
              className="grid grid-cols-3 gap-2.5 mb-7"
              role="tablist"
              aria-label="Select sample budget tier"
            >
              {BUDGET_TIERS.map((tier) => {
                const isSelected = tier.id === selectedBudgetId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedBudgetId(tier.id)}
                    className={`py-3 px-4 rounded-[4px] border font-inter text-[13px] font-medium tracking-[0.8px] transition-all ${
                      isSelected
                        ? "bg-[#3A2D27] text-[#FDFCFB] border-[#3A2D27]"
                        : "bg-[#F5EFEB] text-[#3A2D27] border-[#E8DFD8] hover:border-[#CFA886]"
                    }`}
                  >
                    {tier.budget}
                  </button>
                );
              })}
            </div>

            {/* Active Comparison Result */}
            <div className="space-y-4">
              <div className="p-5 rounded-[6px] border border-[#E8DFD8] bg-[#F5EFEB]/60">
                <span className="font-inter text-[10px] uppercase tracking-[1.8px] text-[#3A2D27]/55 block mb-1">
                  Typical Traditional Mined Retail
                </span>
                <p className="font-cormorant text-[22px] text-[#3A2D27]/80">
                  {activeTier.minedSpec}
                </p>
              </div>

              <div className="p-5 rounded-[6px] border border-[#CFA886] bg-[#F5EFEB]">
                <span className="font-inter text-[10px] uppercase tracking-[1.8px] text-[#9E7652] font-semibold block mb-1">
                  Blush &amp; Brilliance Lab-Grown Direct
                </span>
                <p className="font-cormorant text-[25px] font-semibold text-[#3A2D27]">
                  {activeTier.labSpec}
                </p>
                <p className="font-inter font-light text-[13px] text-[#3A2D27]/80 leading-relaxed mt-2">
                  {activeTier.takeaway}
                </p>
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-[#E8DFD8] flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 font-inter font-medium text-[11px] uppercase tracking-[1.8px] text-[#3A2D27] hover:text-[#9E7652] transition-colors"
              >
                Compare Live Pieces in Shop
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/custom-order"
                className="inline-flex items-center justify-center bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[11px] uppercase tracking-[1.6px] px-5 py-3 rounded-[2px] transition-colors"
              >
                Request Custom Stone Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive "What Every Spec Card Tells You" Explorer + Prong Craft Photo */}
      <section
        id="spec-clarity"
        className="w-full bg-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-3">
              Zero Jargon. Total Clarity.
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#3A2D27] leading-[1.12]">
              Know Every Spec Before You Checkout.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Interactive Tabs & Active Detail Card */}
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {SPEC_TABS.map((tab) => {
                  const isActive = tab.id === activeSpecId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveSpecId(tab.id)}
                      className={`text-left p-3.5 rounded-[6px] border transition-all ${
                        isActive
                          ? "bg-[#3A2D27] border-[#3A2D27] text-[#FDFCFB]"
                          : "bg-[#F5EFEB]/70 border-[#E8DFD8] text-[#3A2D27] hover:border-[#CFA886]"
                      }`}
                    >
                      <span
                        className={`block font-cormorant italic text-[17px] leading-none mb-1.5 ${
                          isActive ? "text-[#CFA886]" : "text-[#9E7652]"
                        }`}
                      >
                        {tab.code}
                      </span>
                      <span className="block font-inter font-medium text-[12px] leading-snug">
                        {tab.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Spec Detail Panel */}
              <div className="bg-[#F5EFEB] border border-[#E8DFD8] rounded-[8px] p-7 sm:p-9">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="font-inter text-[11px] uppercase tracking-[1.8px] text-[#9E7652] font-medium">
                      {activeSpec.subtitle}
                    </p>
                    <h3 className="font-cormorant text-[28px] sm:text-[32px] text-[#3A2D27] font-normal mt-1">
                      {activeSpec.title}
                    </h3>
                  </div>
                  <div className="w-11 h-11 rounded-full bg-[#FDFCFB] border border-[#CFA886]/50 flex items-center justify-center shrink-0">
                    <ActiveSpecIcon className="w-5 h-5 text-[#9E7652] stroke-[1.5]" />
                  </div>
                </div>

                <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#3A2D27]/80 leading-[1.8] mb-7">
                  {activeSpec.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeSpec.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[6px] px-4 py-3.5"
                    >
                      <span className="block font-inter text-[10px] uppercase tracking-[1.5px] text-[#3A2D27]/55">
                        {fact.label}
                      </span>
                      <span className="block font-inter font-medium text-[13px] text-[#3A2D27] mt-1">
                        {fact.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Square Craftsmanship Macro Image */}
            <div className="lg:col-span-5">
              <div className="aspect-square overflow-hidden rounded-[8px] border border-[#E8DFD8] bg-[#F5EFEB] shadow-[0_14px_36px_rgba(58,45,39,0.07)]">
                <img
                  src={CRAFT_MACRO_URL}
                  alt="14K yellow gold oval solitaire ring with micro-pavé gallery beside jeweler tweezers"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-inter font-light text-[12px] text-[#3A2D27]/65 mt-3 text-center">
                Hand-finished 14K solid gold cathedral gallery &amp; micro-pav&eacute; halo inspection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Everyday Luxury Lookbook + 10x Quality Checkpoints */}
      <section
        id="quality-checks"
        className="w-full bg-[#F5EFEB] border-t border-[#E8DFD8] py-20 md:py-24 px-6 sm:px-10 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Portrait Lookbook Photo + Quick Shop Category Pills */}
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] overflow-hidden rounded-[8px] border border-[#E8DFD8] bg-[#FDFCFB] shadow-[0_14px_36px_rgba(58,45,39,0.08)]">
              <img
                src={EVERYDAY_LUXURY_URL}
                alt="14K gold diamond stud earrings, floating bezel pendant necklace, and solitaire ring stack on ivory linen"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-2.5 mt-4">
              <Link
                href="/shop?category=earrings"
                className="text-center py-2.5 px-2 rounded-[4px] bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.2px] text-[#3A2D27] transition-colors"
              >
                Studs
              </Link>
              <Link
                href="/shop?category=necklaces"
                className="text-center py-2.5 px-2 rounded-[4px] bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.2px] text-[#3A2D27] transition-colors"
              >
                Pendants
              </Link>
              <Link
                href="/shop?category=rings"
                className="text-center py-2.5 px-2 rounded-[4px] bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.2px] text-[#3A2D27] transition-colors"
              >
                Rings
              </Link>
            </div>
          </div>

          {/* Right Quality Checkpoints & Closing Actions */}
          <div className="lg:col-span-7">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-3">
              Confidence From the Inside Out
            </span>
            <h2 className="font-cormorant font-normal text-[34px] sm:text-[42px] text-[#3A2D27] leading-[1.12] mb-4">
              Every Piece Cleared at 10x Magnification.
            </h2>
            <p className="font-inter font-light text-[15px] text-[#3A2D27]/80 leading-[1.8] mb-8">
              True quality shows up after months of daily wear—the security of every prong tip, the fluidity of every clasp, and an exact laser-inscribed grading match.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {QUALITY_CHECKS.map((chk) => (
                <div
                  key={chk.num}
                  className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[6px] p-6"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-cormorant italic text-[22px] text-[#CFA886] leading-none">
                      {chk.num}
                    </span>
                    <Check className="w-4 h-4 text-[#9E7652]" />
                  </div>
                  <h3 className="font-cormorant text-[21px] text-[#3A2D27] font-normal mb-2">
                    {chk.title}
                  </h3>
                  <p className="font-inter font-light text-[13px] text-[#3A2D27]/75 leading-[1.75]">
                    {chk.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Clean Closing CTA Bar */}
            <div className="mt-10 pt-8 border-t border-[#E8DFD8] flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Explore Fine Jewelry
              </Link>
              <Link
                href="/certificate"
                className="inline-flex items-center justify-center border border-[#3A2D27] text-[#3A2D27] hover:bg-[#3A2D27] hover:text-[#FDFCFB] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                View Sample IGI Reports
              </Link>
              <Link
                href="/custom-order"
                className="inline-flex items-center gap-1.5 font-inter font-medium text-[12px] uppercase tracking-[1.5px] text-[#3A2D27] hover:text-[#9E7652] px-2 py-2 transition-colors"
              >
                Start a Custom Design
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
