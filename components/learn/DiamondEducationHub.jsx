"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, BookOpen, ShieldCheck, Layers, Ruler } from "lucide-react";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";

const ANATOMY_IMG_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/learn-diamond-anatomy.jpg";

const METALS_IMG_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/learn-metal-alloys.jpg";

const CHAPTERS = [
  { num: "01", label: "The 4Cs Interactive", href: "#the-4cs" },
  { num: "02", label: "Diamond Shapes", href: "#shapes" },
  { num: "03", label: "14K, 18K & Platinum", href: "#metals" },
  { num: "04", label: "CVD vs HPHT Science", href: "#cvd-hpht" },
  { num: "05", label: "Buyer FAQ", href: "#learn-faq" },
];

const FOUR_CS_DATA = {
  cut: {
    code: "01",
    name: "Cut",
    tagline: "The #1 Driver of Visible Sparkle",
    intro:
      "Cut does not mean shape—it measures how accurately a diamond's facets angle light back to your eye. Even a D-color stone looks muted if cut too shallow or too deep.",
    tip: "Blush & Brilliance prioritizes Ideal and Excellent cut symmetry across every center stone.",
    options: [
      {
        id: "ideal",
        label: "Ideal / Excellent",
        badge: "Studio Standard",
        summary: "Maximum internal light return, balanced arrows pattern, crisp edge-to-edge white and spectral fire.",
        specs: [
          { k: "Light Return", v: "Optimal Brilliance & Fire" },
          { k: "Table / Depth", v: "Precision Proportions" },
        ],
      },
      {
        id: "very-good",
        label: "Very Good",
        badge: "Balanced Option",
        summary: "Reflects nearly all incoming light with virtually no leakage to the naked eye—occasionally chosen on fancy cuts.",
        specs: [
          { k: "Light Return", v: "Strong Scintillation" },
          { k: "Symmetry", v: "Tight Facet Alignment" },
        ],
      },
      {
        id: "poor-avoid",
        label: "Fair / Shallow",
        badge: "We Exclude",
        summary: "Allows light to escape through the bottom pavilion instead of returning through the crown, creating dull center zones.",
        specs: [
          { k: "Light Return", v: "Noticeable Windowing" },
          { k: "Status", v: "Excluded from Inventory" },
        ],
      },
    ],
  },
  color: {
    code: "02",
    name: "Color",
    tagline: "Match Your Stone to Your Precious Metal",
    intro:
      "Diamonds are graded D through Z based on trace nitrogen absence. The right color grade depends heavily on whether you wear White Gold/Platinum or warm Yellow Gold.",
    tip: "Choose D–F for crisp icy sparkle in White Gold & Platinum, or E–H to complement warm 14K Yellow Gold.",
    options: [
      {
        id: "def",
        label: "D – E (Colorless)",
        badge: "Icy White Benchmark",
        summary: "Virtually zero detectable tint under studio light—ideal for Platinum, 14K White Gold, and emerald/asscher step cuts.",
        specs: [
          { k: "Best Metals", v: "14K White Gold & 950 Platinum" },
          { k: "Visual Tone", v: "Crisp Architectural White" },
        ],
      },
      {
        id: "f-grade",
        label: "F (Colorless)",
        badge: "Most Popular US Pick",
        summary: "Indistinguishable from D face-up to almost every observer while letting you prioritize a larger carat or VVS clarity.",
        specs: [
          { k: "Best Metals", v: "All Metals (White, Yellow, Rose)" },
          { k: "Visual Tone", v: "Bright Pure Brilliance" },
        ],
      },
      {
        id: "gh",
        label: "G – H (Near Colorless)",
        badge: "Warm Gold Value",
        summary: "Faces up clean white while pairing naturally with warm champagne 14K Yellow or Rose Gold prongs and bezels.",
        specs: [
          { k: "Best Metals", v: "14K Yellow Gold & 14K Rose Gold" },
          { k: "Visual Tone", v: "Soft Champagne Warmth" },
        ],
      },
    ],
  },
  clarity: {
    code: "03",
    name: "Clarity",
    tagline: "What Looks Clean to the Human Eye",
    intro:
      "Gemologists grade internal microscopic inclusions at 10x loupe magnification. Beyond VS1, differences are invisible without specialized optics.",
    tip: "VS1–VVS2 delivers 100% eye-clean sparkle without overpaying for microscopic perfection only a microscope sees.",
    options: [
      {
        id: "vvs",
        label: "IF – VVS2",
        badge: "Collector Purist",
        summary: "Near-microscopic purity even under 10x magnification. Recommended primarily for large step cuts like Emerald and Asscher.",
        specs: [
          { k: "10x Inspection", v: "Minimal Pinpoint Traces" },
          { k: "Best Shapes", v: "Emerald, Asscher, 3ct+ Solitaires" },
        ],
      },
      {
        id: "vs",
        label: "VS1 – VS2",
        badge: "Smart Luxury Sweet Spot",
        summary: "Completely eye-clean face-up in real life. Lets you allocate budget toward superior cut proportions and a fuller carat size.",
        specs: [
          { k: "Naked Eye", v: "100% Eye-Clean Face-Up" },
          { k: "Best Shapes", v: "Round, Oval, Radiant, Cushion, Pear" },
        ],
      },
      {
        id: "si",
        label: "SI1",
        badge: "Vetted Selectively",
        summary: "Selected only when inclusions sit discreetly under a prong or table perimeter and remain unseen at arm's length.",
        specs: [
          { k: "Selection Rule", v: "Hand-Inspected for Zero Clouding" },
          { k: "Usage", v: "Select Everyday & Accent Stones" },
        ],
      },
    ],
  },
  carat: {
    code: "04",
    name: "Carat",
    tagline: "Actual Millimeter Spread on the Hand",
    intro:
      "Carat measures physical weight (1 carat = 0.20 grams), while elongated cuts like Oval, Emerald, and Marquise show larger millimeter coverage per carat than deep cuts.",
    tip: "Compare millimeter length and width below to picture true proportion on US ring sizes.",
    options: [
      {
        id: "1ct",
        label: "1.00 – 1.25 ct",
        badge: "Refined Everyday",
        summary: "Low-profile classic proportion that stacks cleanly inside any everyday ring wardrobe without overpowering slender fingers.",
        specs: [
          { k: "Round Spread", v: "~6.4 – 6.9 mm Diameter" },
          { k: "Oval Spread", v: "~7.8 × 5.6 mm Elongated" },
        ],
      },
      {
        id: "2ct",
        label: "1.80 – 2.25 ct",
        badge: "Signature US Engagement",
        summary: "Noticeable statement brilliance across the finger with crisp gallery proportions—our most requested engagement range.",
        specs: [
          { k: "Round Spread", v: "~7.9 – 8.4 mm Diameter" },
          { k: "Oval Spread", v: "~9.8 × 6.9 mm Elongated" },
        ],
      },
      {
        id: "3ct",
        label: "2.75 – 3.25 ct+",
        badge: "High-Jewelry Statement",
        summary: "Commanding finger coverage best paired with sturdy 4- or 6-prong cathedral baskets and solid 14K/18K gold shanks.",
        specs: [
          { k: "Round Spread", v: "~9.0 – 9.5 mm Diameter" },
          { k: "Oval Spread", v: "~11.2 × 7.8 mm Elongated" },
        ],
      },
    ],
  },
};

const DIAMOND_SHAPE_GUIDE = [
  { name: "Round", slug: "round", ratio: "1.00", note: "58 precision facets engineered for peak symmetrical light return." },
  { name: "Oval", slug: "oval", ratio: "1.35 – 1.48", note: "Elongates the finger softly with large face-up spread." },
  { name: "Emerald", slug: "emerald", ratio: "1.35 – 1.50", note: "Long architectural step facets with clean mirror flashes." },
  { name: "Radiant", slug: "radiant", ratio: "1.20 – 1.35", note: "Trimmed corners pairing rectangular lines with crushed-ice fire." },
  { name: "Cushion", slug: "cushion", ratio: "1.00 – 1.15", note: "Soft rounded corners delivering pillowy vintage brilliance." },
  { name: "Pear", slug: "pear", ratio: "1.45 – 1.60", note: "Graceful teardrop silhouette flattering solitaire rings and drops." },
  { name: "Marquise", slug: "marquise", ratio: "1.85 – 2.10", note: "Regal pointed silhouette offering maximum surface length per carat." },
  { name: "Princess", slug: "princess", ratio: "1.00 – 1.04", note: "Crisp modern square geometry with sharp chevron scintillation." },
];

const METALS_COMPARISON = [
  {
    metal: "14K Solid Gold (Yellow, White, Rose)",
    purity: "58.3% Pure Gold",
    feel: "Most durable everyday choice for prongs, clasps, and stackable bands; resists subtle dings better than softer high-karat alloys.",
  },
  {
    metal: "18K Solid Gold (Yellow, White, Rose)",
    purity: "75.0% Pure Gold",
    feel: "Richer saturated gold warmth and noticeably heavier heirloom density, ideal for dress pieces and custom engagement solitaires.",
  },
  {
    metal: "950 Platinum",
    purity: "95.0% Pure Platinum",
    feel: "Naturally luminous white without rhodium replating—hypoallergenic, heavy, and exceptionally secure around center diamond prongs.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Are lab-grown diamonds genuinely real diamonds?",
    a: "Yes. Both the FTC and leading gemological laboratories classify lab-grown diamonds as real diamonds. They share identical carbon crystal structure, refractive index (2.417), and 10/10 Mohs hardness with mined diamonds.",
  },
  {
    q: "Can a jeweler tell a lab-grown diamond apart visually?",
    a: "No—not with the naked eye or a standard 10x jeweler loupe. Only specialized UV luminescence spectroscopy detects whether a stone grew inside the earth or inside a CVD/HPHT reactor.",
  },
  {
    q: "What should I prioritize first when choosing specs?",
    a: "Start with Cut and Shape first, since cut controls brightness and shape defines personality on the hand. From there, E–F Color and VS1–VS2 Clarity look spotless face-up while maximizing carat presence.",
  },
  {
    q: "Do Blush & Brilliance stones include independent certification?",
    a: "Center diamonds and eligible solitaire pieces arrive with independent IGI or GIA grading dossiers verifying exact carat weight, measurements, color, clarity, and girdle laser serial numbers.",
  },
  {
    q: "Should I pick 14K Gold or 18K Gold for daily wear?",
    a: "For everyday engagement rings, tennis bracelets, and stackers worn continuously, 14K solid gold offers stronger scratch and bend resistance while maintaining identical water resistance and lifetime shine.",
  },
];

export default function DiamondEducationHub() {
  const [activeC, setActiveC] = useState("cut");
  const [selectedOptionMap, setSelectedOptionMap] = useState({
    cut: "ideal",
    color: "f-grade",
    clarity: "vs",
    carat: "2ct",
  });

  const currentCategory = FOUR_CS_DATA[activeC] || FOUR_CS_DATA.cut;
  const activeOptionId = selectedOptionMap[activeC];
  const currentOption =
    currentCategory.options.find((o) => o.id === activeOptionId) ||
    currentCategory.options[0];

  const handleSelectOption = (optionId) => {
    setSelectedOptionMap((prev) => ({ ...prev, [activeC]: optionId }));
  };

  return (
    <>
      {/* 1. Editorial Index Masthead (Distinct Library Layout) */}
      <section className="w-full bg-[#FDFCFB] py-14 md:py-20 px-6 sm:px-10 lg:px-12 border-b border-[#E8DFD8]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <BookOpen className="w-3.5 h-3.5 text-[#9E7652]" />
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652]">
                Diamond Education Library
              </span>
            </div>

            <h1 className="font-cormorant font-normal text-[40px] sm:text-[54px] lg:text-[62px] text-[#3A2D27] leading-[1.06]">
              The Diamond &amp; Metal
              <span className="block italic text-[#9E7652]">
                Buyer&apos;s Guide.
              </span>
            </h1>

            <p className="font-inter font-light text-[15px] sm:text-[16px] text-[#3A2D27]/80 leading-[1.8] mt-5 max-w-2xl">
              Everything US shoppers need to evaluate Cut, Color, Clarity, Carat millimeter spread, silhouette ratios, and 14K vs 18K precious metals—explained clearly without sales jargon.
            </p>

            {/* Quick Chapter Directory */}
            <div className="mt-8 pt-7 border-t border-[#E8DFD8] grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {CHAPTERS.map((chap) => (
                <a
                  key={chap.num}
                  href={chap.href}
                  className="group flex items-center gap-2.5 px-3.5 py-2.5 rounded-[4px] bg-[#F5EFEB]/75 hover:bg-[#3A2D27] border border-[#E8DFD8] hover:border-[#3A2D27] transition-colors"
                >
                  <span className="font-cormorant italic text-[16px] text-[#9E7652] group-hover:text-[#CFA886]">
                    {chap.num}
                  </span>
                  <span className="font-inter font-medium text-[11px] tracking-[0.6px] uppercase text-[#3A2D27] group-hover:text-[#FDFCFB]">
                    {chap.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-square overflow-hidden rounded-[8px] border border-[#E8DFD8] bg-[#F5EFEB] shadow-[0_14px_36px_rgba(58,45,39,0.07)]">
              <img
                src={ANATOMY_IMG_URL}
                alt="Ideal-cut round brilliant and oval lab-grown diamonds side-by-side showing facet symmetry"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-inter font-light text-[12px] text-[#3A2D27]/65 mt-3 text-center">
              Ideal round brilliant light symmetry alongside an elongated oval facet structure
            </p>
          </div>
        </div>
      </section>

      {/* 2. Interactive 4Cs Explorer */}
      <section
        id="the-4cs"
        className="w-full bg-[#F5EFEB] py-20 md:py-24 px-6 sm:px-10 lg:px-12 border-b border-[#E8DFD8]"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2.5">
                Module 01 &bull; Interactive Guide
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#3A2D27] leading-tight">
                Master the 4Cs Before You Choose
              </h2>
            </div>
            <p className="font-inter font-light text-[13px] text-[#3A2D27]/75 max-w-md">
              Select Cut, Color, Clarity, or Carat below and click individual grades to see how each impacts sparkle and budget.
            </p>
          </div>

          {/* 4Cs Selector Strip */}
          <div
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-7"
            role="tablist"
            aria-label="Diamond 4Cs selector"
          >
            {Object.entries(FOUR_CS_DATA).map(([key, item]) => {
              const isSelected = activeC === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveC(key)}
                  className={`text-left px-5 py-4 rounded-[6px] border transition-all ${
                    isSelected
                      ? "bg-[#3A2D27] border-[#3A2D27] text-[#FDFCFB]"
                      : "bg-[#FDFCFB] border-[#E8DFD8] text-[#3A2D27] hover:border-[#CFA886]"
                  }`}
                >
                  <span
                    className={`block font-inter text-[10px] uppercase tracking-[1.8px] ${
                      isSelected ? "text-[#CFA886]" : "text-[#9E7652]"
                    }`}
                  >
                    C-{item.code}
                  </span>
                  <span className="block font-cormorant text-[25px] font-normal mt-0.5">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active C Interactive Panel */}
          <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[8px] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="font-inter text-[11px] uppercase tracking-[1.8px] text-[#9E7652] font-medium">
                  {currentCategory.tagline}
                </p>
                <h3 className="font-cormorant text-[32px] text-[#3A2D27] font-normal mt-1">
                  Understanding {currentCategory.name}
                </h3>
              </div>
              <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#3A2D27]/80 leading-[1.8]">
                {currentCategory.intro}
              </p>

              <div className="bg-[#F5EFEB] border-l-2 border-[#CFA886] px-5 py-4 rounded-r-[4px]">
                <span className="block font-inter text-[10px] uppercase tracking-[1.6px] text-[#9E7652] font-semibold mb-1">
                  Atelier Recommendation
                </span>
                <p className="font-inter text-[13px] text-[#3A2D27]/85 leading-relaxed">
                  {currentCategory.tip}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {/* Grade Option Pills */}
              <div className="flex flex-wrap gap-2.5">
                {currentCategory.options.map((opt) => {
                  const isOptSelected = opt.id === currentOption.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(opt.id)}
                      className={`px-4 py-2.5 rounded-[4px] border font-inter text-[12px] font-medium tracking-[0.5px] transition-all ${
                        isOptSelected
                          ? "bg-[#3A2D27] border-[#3A2D27] text-[#FDFCFB]"
                          : "bg-[#F5EFEB]/80 border-[#E8DFD8] text-[#3A2D27] hover:border-[#CFA886]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Grade Card */}
              <div className="bg-[#F5EFEB]/75 border border-[#E8DFD8] rounded-[6px] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h4 className="font-cormorant text-[26px] text-[#3A2D27]">
                    {currentOption.label}
                  </h4>
                  <span className="inline-flex px-3 py-1 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] font-inter text-[10px] uppercase tracking-[1.4px] text-[#9E7652] font-medium">
                    {currentOption.badge}
                  </span>
                </div>

                <p className="font-inter font-light text-[14px] text-[#3A2D27]/80 leading-[1.75] mb-6">
                  {currentOption.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentOption.specs.map((spec) => (
                    <div
                      key={spec.k}
                      className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[4px] px-4 py-3"
                    >
                      <span className="block font-inter text-[10px] uppercase tracking-[1.4px] text-[#3A2D27]/55">
                        {spec.k}
                      </span>
                      <span className="block font-inter font-medium text-[13px] text-[#3A2D27] mt-0.5">
                        {spec.v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Shoppable Diamond Shape & Ratio Guide */}
      <section
        id="shapes"
        className="w-full bg-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2.5">
              Module 02 &bull; Silhouettes &amp; Ratios
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[42px] text-[#3A2D27] leading-tight">
              Compare Iconic Diamond Shapes
            </h2>
            <p className="font-inter font-light text-[14px] text-[#3A2D27]/70 mt-3">
              Select any silhouette to filter live Blush &amp; Brilliance pieces crafted in that cut.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DIAMOND_SHAPE_GUIDE.map((shape) => (
              <Link
                key={shape.slug}
                href={`/shop?shape=${shape.slug}`}
                className="group bg-[#F5EFEB]/70 hover:bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] rounded-[8px] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(58,45,39,0.06)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] group-hover:border-[#CFA886] flex items-center justify-center transition-colors">
                      <StoneShapeIcon
                        shapeId={shape.slug}
                        className="w-7 h-7 text-[#3A2D27] group-hover:text-[#9E7652] transition-colors"
                        strokeWidth={1.15}
                      />
                    </div>
                    <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-[#3A2D27]/55">
                      Ratio {shape.ratio}
                    </span>
                  </div>

                  <h3 className="font-cormorant text-[24px] text-[#3A2D27] font-normal mb-2">
                    {shape.name}
                  </h3>
                  <p className="font-inter font-light text-[13px] text-[#3A2D27]/75 leading-relaxed">
                    {shape.note}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#E8DFD8] flex items-center justify-between font-inter font-medium text-[11px] uppercase tracking-[1.4px] text-[#3A2D27] group-hover:text-[#9E7652]">
                  <span>Shop {shape.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Dark Espresso Metals & CVD/HPHT Crystal Formation */}
      <section
        id="metals"
        className="w-full bg-[#3A2D27] text-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto space-y-20">
          {/* Top: Metals Guide + Multi-Alloy Visual */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-[8px] border border-[#CFA886]/25 shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
                <img
                  src={METALS_IMG_URL}
                  alt="Four minimalist diamond rings comparing 14K white gold, yellow gold, rose gold, and platinum polish"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#CFA886] block">
                Module 03 &bull; Precious Metal Guide
              </span>
              <h2 className="font-cormorant font-normal text-[34px] sm:text-[42px] text-[#FDFCFB] leading-[1.12]">
                Choosing 14K Gold, 18K Gold, or Platinum
              </h2>

              <div className="space-y-4">
                {METALS_COMPARISON.map((m) => (
                  <div
                    key={m.metal}
                    className="bg-[#FDFCFB]/[0.05] border border-[#FDFCFB]/15 rounded-[6px] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-cormorant text-[22px] text-[#FDFCFB] font-normal">
                        {m.metal}
                      </h3>
                      <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-[#CFA886]">
                        {m.purity}
                      </span>
                    </div>
                    <p className="font-inter font-light text-[13px] text-[#E8DFD8]/80 leading-relaxed">
                      {m.feel}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom: How Lab-Grown Diamonds Form (CVD & HPHT) */}
          <div id="cvd-hpht" className="pt-14 border-t border-[#FDFCFB]/15">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#CFA886] block mb-2.5">
                  Module 04 &bull; Crystal Cultivation
                </span>
                <h2 className="font-cormorant font-normal text-[34px] sm:text-[40px] text-[#FDFCFB] leading-tight">
                  How Lab Diamonds Crystallize: CVD vs HPHT
                </h2>
              </div>
              <Link
                href="/why-lab-grown"
                className="inline-flex items-center gap-2 font-inter text-[11px] uppercase tracking-[1.8px] text-[#CFA886] hover:text-[#FDFCFB] transition-colors shrink-0"
              >
                Compare Lab-Grown vs Mined Value
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#FDFCFB]/[0.04] border border-[#FDFCFB]/15 rounded-[8px] p-7 sm:p-8">
                <span className="font-inter text-[10px] uppercase tracking-[2px] text-[#CFA886] block mb-2">
                  Growth Method 01
                </span>
                <h3 className="font-cormorant text-[26px] text-[#FDFCFB] font-normal mb-3">
                  CVD (Chemical Vapor Deposition)
                </h3>
                <p className="font-inter font-light text-[14px] text-[#E8DFD8]/80 leading-[1.8]">
                  A wafer-thin diamond seed sits inside an ultra-clean vacuum chamber filled with carbon-rich methane plasma. Ionized carbon atoms bond layer-by-layer onto the seed over several weeks—producing high-purity Type IIa diamonds prized for optical clarity.
                </p>
              </div>

              <div className="bg-[#FDFCFB]/[0.04] border border-[#FDFCFB]/15 rounded-[8px] p-7 sm:p-8">
                <span className="font-inter text-[10px] uppercase tracking-[2px] text-[#CFA886] block mb-2">
                  Growth Method 02
                </span>
                <h3 className="font-cormorant text-[26px] text-[#FDFCFB] font-normal mb-3">
                  HPHT (High Pressure High Temperature)
                </h3>
                <p className="font-inter font-light text-[14px] text-[#E8DFD8]/80 leading-[1.8]">
                  Replicating deep earth mantle physics—over 55,000 atmospheres of pressure and 1,400&deg;C—pure carbon melts inside a press cell and crystallizes evenly around a diamond seed into crisp rough ready for master cutting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Practical Buyer FAQ & Resource Navigation */}
      <section
        id="learn-faq"
        className="w-full bg-[#F5EFEB] py-20 md:py-24 px-6 sm:px-10 lg:px-12 border-t border-[#E8DFD8]"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-3">
              Module 05 &bull; Practical Answers
            </span>
            <h2 className="font-cormorant font-normal text-[34px] sm:text-[42px] text-[#3A2D27] leading-[1.12] mb-4">
              Common Buyer Questions
            </h2>
            <p className="font-inter font-light text-[14px] text-[#3A2D27]/75 leading-[1.8] mb-7">
              Still deciding between two diamond cuts or ring sizes? Explore our dedicated US sizing charts and sample IGI certificates or start a custom sketch.
            </p>

            <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[8px] p-6 space-y-3">
              <div className="flex items-center gap-2.5 font-inter text-[13px] text-[#3A2D27]">
                <Ruler className="w-4 h-4 text-[#9E7652]" />
                <Link href="/size-guide" className="hover:text-[#9E7652] underline underline-offset-4">
                  US Ring &amp; Bracelet Size Guide
                </Link>
              </div>
              <div className="flex items-center gap-2.5 font-inter text-[13px] text-[#3A2D27]">
                <ShieldCheck className="w-4 h-4 text-[#9E7652]" />
                <Link href="/certificate" className="hover:text-[#9E7652] underline underline-offset-4">
                  Inspect Sample IGI Certificates
                </Link>
              </div>
              <div className="flex items-center gap-2.5 font-inter text-[13px] text-[#3A2D27]">
                <Layers className="w-4 h-4 text-[#9E7652]" />
                <Link href="/our-craft" className="hover:text-[#9E7652] underline underline-offset-4">
                  See Our 4-Stage Bench Process
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Explore Collection
              </Link>
              <Link
                href="/custom-order"
                className="inline-flex items-center justify-center border border-[#3A2D27] text-[#3A2D27] hover:bg-[#3A2D27] hover:text-[#FDFCFB] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Start a Custom Design
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FDFCFB] border border-[#E8DFD8] rounded-[8px] divide-y divide-[#E8DFD8] px-6 sm:px-8">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="group py-6 cursor-pointer">
                <summary className="flex justify-between items-center gap-4 list-none [&::-webkit-details-marker]:hidden font-cormorant text-[22px] text-[#3A2D27] font-normal focus:outline-none">
                  <span>{item.q}</span>
                  <span className="text-[#CFA886] font-light text-[24px] block group-open:hidden leading-none shrink-0">
                    +
                  </span>
                  <span className="text-[#CFA886] font-light text-[24px] hidden group-open:block leading-none shrink-0">
                    &minus;
                  </span>
                </summary>
                <p className="mt-3 font-inter text-[14px] text-[#3A2D27]/78 leading-[1.8] font-light pr-6">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
