"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Check, Award, ShieldCheck, Truck, Layers } from "lucide-react";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";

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

const BUDGET_PRESETS = [1500, 2500, 3500, 5000];

const SPEC_TABS = [
  {
    id: "diamond",
    code: "01",
    title: "Diamond Grading",
    subtitle: "Plain-English Stone Specifications",
    summary:
      "Every center stone and curated piece arrives with transparent grading specifications — never vague retail ranges or hidden inclusions.",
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
      "What you see in your bag is straightforward — complete delivery timelines, transparent US pricing, insured FedEx® signature tracking, and dedicated human guidance.",
    facts: [
      { label: "US Shipping", value: "Complimentary Insured FedEx®" },
      { label: "Return Window", value: "30-Day Complimentary Returns" },
      { label: "Sizing Support", value: "US Sizes 3 – 10 + Half Sizes" },
      { label: "Human Concierge", value: "Direct Email & WhatsApp Desk" },
    ],
    icon: Truck,
  },
];

const QUALITY_CHECKS = [
  {
    num: "01",
    title: "Microscope Prong Seat Tension",
    detail:
      "Every pavé melee diamond and center stone seat is individually checked under 10x magnification for zero rattle or snag.",
  },
  {
    num: "02",
    title: "Gallery & Mirror Finish Polish",
    detail:
      "Underside galleries, basket bridges, and clasp hinges are hand-polished cleanly — not just visible top surfaces.",
  },
  {
    num: "03",
    title: "Report-to-Girdle Verification",
    detail:
      "Our gemologists verify that your diamond's laser girdle inscription matches its physical IGI or GIA grading dossier before dispatch.",
  },
  {
    num: "04",
    title: "Everyday Proportion Check",
    detail:
      "Stud backs sit flush against the earlobe, tennis bracelets drape without flipping, and bridal bands stack cleanly together.",
  },
];

function computeCaratProjection(budgetUsd) {
  // Illustrative US market carat projection based on budget
  const minedCt = Math.max(0.45, Math.min(1.85, Number(((budgetUsd / 2600) * 0.95).toFixed(2))));
  const labCt = Math.max(1.0, Math.min(3.8, Number(((budgetUsd / 1250) * 1.05).toFixed(2))));

  const minedMm = Number((6.45 * Math.cbrt(minedCt)).toFixed(1));
  const labMm = Number((6.45 * Math.cbrt(labCt)).toFixed(1));

  let tierTakeaway =
    "Significant step up into crisp D–E colorless brilliance with eye-clean VVS2–VS1 clarity.";
  if (budgetUsd <= 1700) {
    tierTakeaway =
      "Doubles visual spread over mined retail — moving from understated into bold 1.25+ ct presence.";
  } else if (budgetUsd >= 3500) {
    tierTakeaway =
      "Unlocks true statement solitaire scale in solid 14K/18K gold or 950 platinum with colorless D–E grading.";
  }

  return {
    minedCt: minedCt.toFixed(2),
    labCt: labCt.toFixed(2),
    minedMm,
    labMm,
    minedQuality: budgetUsd >= 3500 ? "G Color · VS2" : "G–H Color · SI1",
    labQuality: budgetUsd >= 3000 ? "D–E Color · VVS2" : "E–F Color · VS1+",
    takeaway: tierTakeaway,
  };
}

export default function WhyLabGrownExperience() {
  const [budgetUsd, setBudgetUsd] = useState(2500);
  const [activeSpecId, setActiveSpecId] = useState("diamond");

  const projection = useMemo(() => computeCaratProjection(budgetUsd), [budgetUsd]);
  const activeSpec =
    SPEC_TABS.find((s) => s.id === activeSpecId) || SPEC_TABS[0];
  const ActiveSpecIcon = activeSpec.icon;

  // Map diameter in mm smoothly to visual pixel size inside comparison stage
  const minedVisualPx = Math.round(projection.minedMm * 5.2);
  const labVisualPx = Math.round(projection.labMm * 5.2);

  return (
    <>
      {/* 1. Full-Width Warm Travertine Asymmetric Split Hero */}
      <section className="w-full bg-[#EFE8DF] border-b border-[#DFD3C3] py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
          {/* Left Narrative + Jump Pills */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 bg-[#182C25] border border-[#C9A47B]/40 px-3.5 py-1.5 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6B48F]" aria-hidden="true" />
              <span className="font-inter font-medium text-[10.5px] tracking-[2.2px] uppercase text-[#D6B48F]">
                Lab-Grown Diamonds &bull; Blush &amp; Brilliance
              </span>
            </div>

            <h1 className="font-cormorant font-normal text-[42px] sm:text-[52px] lg:text-[60px] text-[#161210] leading-[1.05] tracking-tight">
              Same Atom. Greater Carat.
              <span className="block italic text-[#7A5B47]">
                Zero Earth Mining.
              </span>
            </h1>

            <p className="font-inter font-light text-[15px] sm:text-[16px] text-[#4A3E38] leading-[1.8] mt-5 max-w-2xl">
              Chemically, optically, and physically identical to mined diamonds — selected for ideal cut proportions, set in recycled solid 14K &amp; 18K gold, and transparently graded before you choose.
            </p>

            {/* Quick Section Jump Navigation */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 mt-7">
              <a
                href="#the-science"
                className="px-4 py-2.5 bg-[#FDFCFB] border border-[#DFD3C3] hover:border-[#182C25] hover:bg-[#182C25] hover:text-[#FDFCFB] font-inter text-[11px] uppercase tracking-[1.4px] text-[#161210] transition-colors text-center"
              >
                01 Optical Science
              </a>
              <a
                href="#carat-value"
                className="px-4 py-2.5 bg-[#FDFCFB] border border-[#DFD3C3] hover:border-[#182C25] hover:bg-[#182C25] hover:text-[#FDFCFB] font-inter text-[11px] uppercase tracking-[1.4px] text-[#161210] transition-colors text-center"
              >
                02 Carat Value Slider
              </a>
              <a
                href="#spec-clarity"
                className="px-4 py-2.5 bg-[#FDFCFB] border border-[#DFD3C3] hover:border-[#182C25] hover:bg-[#182C25] hover:text-[#FDFCFB] font-inter text-[11px] uppercase tracking-[1.4px] text-[#161210] transition-colors text-center"
              >
                03 Spec Clarity
              </a>
              <a
                href="#quality-checks"
                className="px-4 py-2.5 bg-[#FDFCFB] border border-[#DFD3C3] hover:border-[#182C25] hover:bg-[#182C25] hover:text-[#FDFCFB] font-inter text-[11px] uppercase tracking-[1.4px] text-[#161210] transition-colors text-center"
              >
                04 10x Inspection
              </a>
            </div>
          </div>

          {/* Right Widescreen Macro Photography */}
          <div className="lg:col-span-6">
            <div className="border border-[#C9A47B]/45 bg-[#161210] overflow-hidden shadow-[0_20px_50px_rgba(22,18,16,0.12)]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={HERO_MACRO_URL}
                  alt="Round brilliant, cushion, and radiant-cut lab-grown diamonds reflecting prismatic light on travertine and dark stone"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-[#182C25] px-5 py-3.5 border-t border-[#C9A47B]/35 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-inter tracking-[1.5px] uppercase text-[#D6B48F]">
                <span>Refractive Index 2.417 &bull; Dispersion 0.044</span>
                <span className="text-[#FDFCFB]">Type IIa Pure Carbon &bull; 10/10 Mohs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Atelier Emerald Equivalence + Live Budget-to-Carat Slider */}
      <section
        id="the-science"
        className="w-full bg-[#182C25] text-[#FDFCFB] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#C9A47B]/30"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left: Scientific Equivalence Table */}
          <div className="lg:col-span-6">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#D6B48F] block mb-3">
              Gemological Fact
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#FDFCFB] leading-[1.1] mb-4">
              Why Gemologists Cannot Tell Them Apart With the Naked Eye
            </h2>
            <p className="font-inter font-light text-[14.5px] sm:text-[15.5px] text-[#E8DFD8] leading-[1.8] mb-8">
              A lab-grown diamond is not cubic zirconia or moissanite. Both earth-mined and studio-grown stones share the exact same carbon-atom crystal lattice, thermal conductivity, and light refraction.
            </p>

            <div className="border border-[#C9A47B]/35 bg-[#11211B] overflow-hidden">
              <div className="grid grid-cols-12 bg-[#161210] px-5 py-3.5 text-[10.5px] font-inter font-semibold uppercase tracking-[1.6px] border-b border-white/10">
                <div className="col-span-4 text-[#EAE4DC]">Property</div>
                <div className="col-span-4 text-[#D6B48F]">Lab-Grown</div>
                <div className="col-span-4 text-[#B8ADA3]">Mined</div>
              </div>
              <div className="divide-y divide-white/10">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.metric}
                    className="grid grid-cols-12 gap-2 px-5 py-4 text-[12.5px] sm:text-[13px] font-inter items-center"
                  >
                    <div className="col-span-4 text-[#FDFCFB] font-medium">
                      {row.metric}
                    </div>
                    <div className="col-span-4 text-[#D6B48F] font-normal">
                      {row.lab}
                    </div>
                    <div className="col-span-4 text-[#CFC7BE] font-light">
                      {row.mined}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive Budget Slider + Visual Millimeter Scale */}
          <div
            id="carat-value"
            className="lg:col-span-6 bg-[#FDFCFB] text-[#161210] border border-[#C9A47B]/45 p-6 sm:p-9 shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="font-inter font-medium text-[11px] tracking-[2.2px] uppercase text-[#182C25]">
                Interactive Carat &amp; Spread Scale
              </span>
              <span className="font-cormorant text-[28px] font-semibold text-[#182C25] leading-none">
                ${budgetUsd.toLocaleString("en-US")}
              </span>
            </div>

            <h3 className="font-cormorant font-normal text-[30px] sm:text-[36px] text-[#161210] leading-tight">
              What Your Budget Buys
            </h3>
            <p className="font-inter font-light text-[13px] text-[#5C4E47] mt-1.5 mb-5">
              Slide or pick a budget tier to compare typical mined retail size against Blush &amp; Brilliance direct lab-grown carat presence:
            </p>

            {/* Range Slider */}
            <div className="mb-4">
              <label htmlFor="budget-carat-slider" className="sr-only">
                Fine jewelry budget in USD
              </label>
              <input
                id="budget-carat-slider"
                type="range"
                min={1200}
                max={5000}
                step={100}
                value={budgetUsd}
                onChange={(e) => setBudgetUsd(Number(e.target.value))}
                className="w-full accent-[#182C25] bg-[#EFE8DF] h-2 cursor-pointer"
              />
              <div className="flex justify-between font-inter text-[10.5px] text-[#6E6059] mt-1">
                <span>$1,200</span>
                <span>$3,000</span>
                <span>$5,000</span>
              </div>
            </div>

            {/* Preset Buttons */}
            <div className="grid grid-cols-4 gap-2 mb-6">
              {BUDGET_PRESETS.map((preset) => {
                const active = budgetUsd === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setBudgetUsd(preset)}
                    className={`py-2.5 px-2 border font-inter text-[12px] font-medium transition-colors ${
                      active
                        ? "bg-[#182C25] text-[#D6B48F] border-[#182C25]"
                        : "bg-[#EFE8DF] text-[#161210] border-[#DFD3C3] hover:border-[#182C25]"
                    }`}
                  >
                    ${preset.toLocaleString("en-US")}
                  </button>
                );
              })}
            </div>

            {/* Side-by-Side Millimeter Diamond Scale Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 border border-[#DFD3C3] bg-[#F7F3EE] flex flex-col justify-between">
                <div>
                  <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-[#6E6059] block mb-2">
                    Traditional Mined Retail
                  </span>
                  <div className="h-16 flex items-center justify-start">
                    <div
                      className="flex items-center justify-center rounded-full border border-dashed border-[#9A744D]/60 bg-white"
                      style={{
                        width: `${minedVisualPx}px`,
                        height: `${minedVisualPx}px`,
                      }}
                    >
                      <StoneShapeIcon
                        shapeId="round"
                        className="w-4/5 h-4/5 text-[#6E6059]"
                        strokeWidth={1.1}
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-[#DFD3C3]">
                  <p className="font-cormorant text-[25px] text-[#3A2D27] leading-none">
                    ~{projection.minedCt} ct{" "}
                    <span className="text-[15px] text-[#6E6059]">({projection.minedMm} mm)</span>
                  </p>
                  <p className="font-inter text-[11.5px] text-[#6E6059] mt-1">
                    {projection.minedQuality}
                  </p>
                </div>
              </div>

              <div className="p-5 border-2 border-[#182C25] bg-[#EFE8DF] flex flex-col justify-between">
                <div>
                  <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-[#182C25] font-semibold block mb-2">
                    Blush &amp; Brilliance Direct
                  </span>
                  <div className="h-16 flex items-center justify-start">
                    <div
                      className="flex items-center justify-center rounded-full bg-[#182C25] shadow-md transition-all duration-200"
                      style={{
                        width: `${labVisualPx}px`,
                        height: `${labVisualPx}px`,
                      }}
                    >
                      <StoneShapeIcon
                        shapeId="round"
                        className="w-4/5 h-4/5 text-[#D6B48F]"
                        strokeWidth={1.2}
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-[#C9A47B]/40">
                  <p className="font-cormorant text-[27px] font-semibold text-[#182C25] leading-none">
                    ~{projection.labCt} ct{" "}
                    <span className="text-[16px] font-normal text-[#3A2D27]">
                      ({projection.labMm} mm)
                    </span>
                  </p>
                  <p className="font-inter text-[11.5px] font-medium text-[#161210] mt-1">
                    {projection.labQuality}
                  </p>
                </div>
              </div>
            </div>

            <p className="font-inter font-light text-[13px] text-[#4A3E38] leading-relaxed mt-4 bg-[#F7F3EE] border-l-2 border-[#182C25] px-4 py-3">
              {projection.takeaway}
            </p>

            <div className="mt-6 pt-5 border-t border-[#E5DCD2] flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 font-inter font-medium text-[11px] uppercase tracking-[1.8px] text-[#182C25] hover:text-[#9A744D] transition-colors"
              >
                Compare Live Pieces in Shop
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/custom-order"
                className="inline-flex items-center justify-center bg-[#182C25] text-[#FDFCFB] hover:bg-[#161210] font-inter font-medium text-[11px] uppercase tracking-[1.6px] px-5 py-3 transition-colors"
              >
                Request Custom Stone Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Porcelain Ivory Spec Clarity Explorer */}
      <section
        id="spec-clarity"
        className="w-full bg-[#FDFCFB] py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E5DCD2] mb-10">
            <div>
              <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#182C25] mb-2.5">
                <span className="w-5 h-[1px] bg-[#C9A47B]" aria-hidden="true" />
                Zero Jargon. Total Clarity.
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#161210] leading-[1.1]">
                Know Every Spec Before You Checkout.
              </h2>
            </div>

            <Link
              href="/learn"
              className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.6px] font-medium text-[#182C25] hover:text-[#9A744D] border-b border-[#182C25]/40 pb-1 self-start md:self-auto"
            >
              Read Full 4Cs &amp; Metals Guide <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            {/* Left Interactive Tabs & Active Detail Card */}
            <div className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {SPEC_TABS.map((tab) => {
                  const isActive = tab.id === activeSpecId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveSpecId(tab.id)}
                      className={`text-left p-4 border transition-colors ${
                        isActive
                          ? "bg-[#182C25] border-[#182C25] text-[#FDFCFB]"
                          : "bg-[#F7F3EE] border-[#DFD3C3] text-[#161210] hover:border-[#182C25]"
                      }`}
                    >
                      <span
                        className={`block font-cormorant italic text-[18px] leading-none mb-1.5 ${
                          isActive ? "text-[#D6B48F]" : "text-[#9A744D]"
                        }`}
                      >
                        {tab.code}
                      </span>
                      <span className="block font-inter font-medium text-[11.5px] uppercase tracking-[1px] leading-snug">
                        {tab.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Spec Detail Panel */}
              <div className="bg-[#EFE8DF] border border-[#DFD3C3] p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="font-inter text-[10.5px] uppercase tracking-[1.8px] text-[#182C25] font-semibold">
                      {activeSpec.subtitle}
                    </p>
                    <h3 className="font-cormorant text-[30px] sm:text-[34px] text-[#161210] font-normal mt-1">
                      {activeSpec.title}
                    </h3>
                  </div>
                  <div className="w-11 h-11 bg-[#182C25] text-[#D6B48F] flex items-center justify-center shrink-0">
                    <ActiveSpecIcon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                </div>

                <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#3A2D27] leading-[1.78] mb-6">
                  {activeSpec.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {activeSpec.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="bg-[#FDFCFB] border border-[#DFD3C3] px-4 py-3.5"
                    >
                      <span className="block font-inter text-[10px] uppercase tracking-[1.5px] text-[#6E6059]">
                        {fact.label}
                      </span>
                      <span className="block font-inter font-medium text-[13px] text-[#161210] mt-1">
                        {fact.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Square Craftsmanship Macro Image */}
            <div className="lg:col-span-5">
              <div className="aspect-square max-h-[540px] w-full overflow-hidden border border-[#DFD3C3] bg-[#EFE8DF]">
                <img
                  src={CRAFT_MACRO_URL}
                  alt="14K yellow gold oval solitaire ring with micro-pavé gallery beside jeweler tweezers"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-inter font-light text-[12px] text-[#5C4E47] mt-3">
                Hand-finished 14K solid gold cathedral gallery &amp; micro-pavé halo inspection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full-Width Warm Travertine Lookbook + 10x Quality Checkpoints */}
      <section
        id="quality-checks"
        className="w-full bg-[#EFE8DF] border-t border-[#DFD3C3] py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          {/* Left Portrait Lookbook Photo + Quick Shop Category Links */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] lg:aspect-[4/5] max-h-[580px] overflow-hidden border border-[#DFD3C3] bg-[#FDFCFB]">
              <img
                src={EVERYDAY_LUXURY_URL}
                alt="14K gold diamond stud earrings, floating bezel pendant necklace, and solitaire ring stack on ivory linen"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-2.5 mt-4">
              <Link
                href="/shop?category=earrings"
                className="text-center py-3 px-2 bg-[#FDFCFB] border border-[#DFD3C3] hover:bg-[#182C25] hover:border-[#182C25] hover:text-[#FDFCFB] font-inter text-[11px] uppercase tracking-[1.3px] text-[#161210] transition-colors"
              >
                Studs
              </Link>
              <Link
                href="/shop?category=necklaces"
                className="text-center py-3 px-2 bg-[#FDFCFB] border border-[#DFD3C3] hover:bg-[#182C25] hover:border-[#182C25] hover:text-[#FDFCFB] font-inter text-[11px] uppercase tracking-[1.3px] text-[#161210] transition-colors"
              >
                Pendants
              </Link>
              <Link
                href="/shop?category=rings"
                className="text-center py-3 px-2 bg-[#FDFCFB] border border-[#DFD3C3] hover:bg-[#182C25] hover:border-[#182C25] hover:text-[#FDFCFB] font-inter text-[11px] uppercase tracking-[1.3px] text-[#161210] transition-colors"
              >
                Rings
              </Link>
            </div>
          </div>

          {/* Right Quality Checkpoints & Closing Actions */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#182C25] mb-3">
              <span className="w-5 h-[1px] bg-[#9A744D]" aria-hidden="true" />
              Confidence From the Inside Out
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#161210] leading-[1.1] mb-4">
              Every Piece Cleared at 10x Magnification.
            </h2>
            <p className="font-inter font-light text-[15px] text-[#4A3E38] leading-[1.8] mb-8">
              True quality shows up after years of daily wear — the security of every prong tip, the fluidity of every clasp, and an exact laser-inscribed grading match.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {QUALITY_CHECKS.map((chk) => (
                <div
                  key={chk.num}
                  className="bg-[#FDFCFB] border border-[#DFD3C3] hover:border-[#182C25] p-6 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-cormorant italic text-[24px] text-[#182C25] leading-none">
                      {chk.num}
                    </span>
                    <Check className="w-4 h-4 text-[#182C25]" />
                  </div>
                  <h3 className="font-cormorant text-[23px] text-[#161210] font-normal mb-2">
                    {chk.title}
                  </h3>
                  <p className="font-inter font-light text-[13px] text-[#5C4E47] leading-[1.72]">
                    {chk.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Clean Closing CTA Bar */}
            <div className="mt-9 pt-7 border-t border-[#DFD3C3] flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 bg-[#182C25] text-[#FDFCFB] hover:bg-[#161210] font-inter font-medium text-[11.5px] uppercase tracking-[1.8px] px-7 py-4 transition-colors"
              >
                <span>Explore Fine Jewelry</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D6B48F]" />
              </Link>
              <Link
                href="/certificate"
                className="inline-flex items-center justify-center border border-[#182C25] bg-[#FDFCFB] text-[#182C25] hover:bg-[#182C25] hover:text-[#FDFCFB] font-inter font-medium text-[11.5px] uppercase tracking-[1.8px] px-7 py-4 transition-colors"
              >
                View Sample IGI Reports
              </Link>
              <Link
                href="/custom-order"
                className="inline-flex items-center gap-1.5 font-inter font-medium text-[11.5px] uppercase tracking-[1.5px] text-[#161210] hover:text-[#182C25] px-2 py-2 transition-colors"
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
