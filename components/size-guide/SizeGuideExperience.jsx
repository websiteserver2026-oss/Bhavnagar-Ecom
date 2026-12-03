"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Ruler,
  ShieldCheck,
  Check,
  ArrowRight,
  Minus,
  Plus,
} from "lucide-react";

const RING_FIT_HERO_IMG =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/craft-setting-macro.jpg";

const NECKLACE_LAYER_IMG =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/why-everyday-luxury.jpg";

const US_RING_CHART = [
  { us: "US 3", diameter: 14.1, circumference: 44.2, uk: "F", eu: "44" },
  { us: "US 4", diameter: 14.9, circumference: 46.8, uk: "H", eu: "47" },
  { us: "US 4.5", diameter: 15.3, circumference: 48.0, uk: "I", eu: "48" },
  { us: "US 5", diameter: 15.7, circumference: 49.3, uk: "J½", eu: "49" },
  { us: "US 5.5", diameter: 16.1, circumference: 50.6, uk: "K½", eu: "51" },
  { us: "US 6", diameter: 16.5, circumference: 51.9, uk: "L½", eu: "52" },
  { us: "US 6.5", diameter: 16.9, circumference: 53.1, uk: "M½", eu: "53" },
  { us: "US 7", diameter: 17.3, circumference: 54.4, uk: "N½", eu: "54" },
  { us: "US 7.5", diameter: 17.7, circumference: 55.7, uk: "O½", eu: "56" },
  { us: "US 8", diameter: 18.1, circumference: 57.0, uk: "P½", eu: "57" },
  { us: "US 8.5", diameter: 18.5, circumference: 58.3, uk: "Q½", eu: "58" },
  { us: "US 9", diameter: 19.0, circumference: 59.5, uk: "R½", eu: "60" },
  { us: "US 10", diameter: 19.8, circumference: 62.1, uk: "T½", eu: "62" },
];

const TENNIS_BRACELET_SIZES = [
  {
    length: '6.5"',
    cm: "16.5 cm",
    wristRange: '5.5" – 6.0" Wrist',
    fitNote: "Petite fit — sits snugly with gentle drape.",
  },
  {
    length: '7.0"',
    cm: "17.8 cm",
    wristRange: '6.0" – 6.5" Wrist',
    fitNote: "Most popular standard US diamond bracelet length.",
  },
  {
    length: '7.5"',
    cm: "19.0 cm",
    wristRange: '6.5" – 7.0" Wrist',
    fitNote: "Relaxed drape allowing comfortable wrist movement.",
  },
  {
    length: '8.0"',
    cm: "20.3 cm",
    wristRange: '7.0" – 7.5" Wrist',
    fitNote: "Extended length ideal for layering alongside a timepiece.",
  },
];

const BANGLE_SIZES = [
  {
    size: "Small (S)",
    innerDiameter: "58 mm",
    wristUpTo: "6.5 inches",
    note: "Close contoured oval fit for delicate wrists.",
  },
  {
    size: "Medium (M)",
    innerDiameter: "60 mm",
    wristUpTo: "7.0 inches",
    note: "Standard everyday hinged bangle fit across US sizes.",
  },
  {
    size: "Large (L)",
    innerDiameter: "64 mm",
    wristUpTo: "7.5 inches",
    note: "Comfortable everyday clearance for stacked cuffs.",
  },
  {
    size: "Extra Large (XL)",
    innerDiameter: "68 mm",
    wristUpTo: "8.0 inches",
    note: "Generous oval silhouette for effortless clasp closure.",
  },
];

const NECKLACE_LENGTHS = [
  {
    id: "14",
    inches: '14"',
    cm: "35.5 cm",
    placement: "Choker / Base of Neck",
    description:
      "Rests cleanly at the hollow of the neck. Ideal for layering delicate gold chains above longer diamond drops.",
    arcY: 98,
    strokeW: 1.8,
  },
  {
    id: "16",
    inches: '16"',
    cm: "40.6 cm",
    placement: "Collarbone",
    description:
      "Our #1 everyday US length for floating solitaire bezel pendants and diamond stations.",
    arcY: 122,
    strokeW: 2.2,
  },
  {
    id: "18",
    inches: '18"',
    cm: "45.7 cm",
    placement: "Below Collarbone",
    description:
      "Classic balanced drop that frames V-necks, crewnecks, and structured tailoring without disappearing.",
    arcY: 150,
    strokeW: 2.2,
  },
  {
    id: "20",
    inches: '20"',
    cm: "50.8 cm",
    placement: "Upper Chest Layer",
    description:
      "Relaxed elongated pendant drape designed to anchor 16-inch and 18-inch everyday stacks.",
    arcY: 180,
    strokeW: 2,
  },
];

export default function SizeGuideExperience() {
  const [measureMode, setMeasureMode] = useState("circumference"); // "diameter" | "circumference"
  const [unit, setUnit] = useState("mm"); // "mm" | "in"
  const [rawValueMm, setRawValueMm] = useState(51.9); // Default US 6
  const [braceletTab, setBraceletTab] = useState("tennis"); // "tennis" | "bangles"
  const [selectedNecklaceId, setSelectedNecklaceId] = useState("16");

  // Match closest US ring size cleanly
  const matchedRing = US_RING_CHART.reduce((closest, row) => {
    const rowVal = measureMode === "diameter" ? row.diameter : row.circumference;
    const closestVal =
      measureMode === "diameter" ? closest.diameter : closest.circumference;
    return Math.abs(rowVal - rawValueMm) < Math.abs(closestVal - rawValueMm)
      ? row
      : closest;
  }, US_RING_CHART[5]);

  const minMm = measureMode === "diameter" ? 13.8 : 43.0;
  const maxMm = measureMode === "diameter" ? 20.2 : 63.5;

  const displayMeasurement =
    unit === "mm"
      ? `${rawValueMm.toFixed(1)} mm`
      : `${(rawValueMm / 25.4).toFixed(2)} in`;

  const handleModeSwitch = (nextMode) => {
    setMeasureMode(nextMode);
    setRawValueMm(
      nextMode === "diameter"
        ? matchedRing.diameter
        : matchedRing.circumference
    );
  };

  const handleSelectRow = (row) => {
    setRawValueMm(
      measureMode === "diameter" ? row.diameter : row.circumference
    );
  };

  // Visual ring circle diameter scaling (14.1mm -> 86px, 19.8mm -> 136px)
  const ringCirclePx = Math.round(
    86 + ((matchedRing.diameter - 14.1) / (19.8 - 14.1)) * 50
  );

  const activeNecklace =
    NECKLACE_LENGTHS.find((n) => n.id === selectedNecklaceId) ||
    NECKLACE_LENGTHS[1];

  return (
    <>
      {/* 1. Fit-Studio Split Masthead */}
      <section className="w-full bg-[#F5EFEB] py-14 md:py-20 px-6 sm:px-10 lg:px-12 border-b border-[#E8DFD8]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <Ruler className="w-4 h-4 text-[#9E7652]" />
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652]">
                Fit Studio &bull; US Sizing Standards
              </span>
            </div>

            <h1 className="font-cormorant font-normal text-[42px] sm:text-[54px] lg:text-[60px] text-[#3A2D27] leading-[1.06]">
              Precision Fit for
              <span className="block italic text-[#9E7652]">Every Piece.</span>
            </h1>

            <p className="font-inter font-light text-[15px] sm:text-[16px] text-[#3A2D27]/80 leading-[1.8] mt-5 max-w-2xl">
              Use our interactive US ring size calculator to convert millimeters or inches instantly, check tennis bracelet and bangle clearances, and preview 14&quot;–20&quot; necklace layering lengths before ordering.
            </p>

            {/* Quick Category Pills */}
            <div className="flex flex-wrap items-center gap-2.5 mt-8">
              <a
                href="#ring-finder"
                className="px-4 py-2.5 rounded-full bg-[#3A2D27] text-[#FDFCFB] font-inter text-[11px] uppercase tracking-[1.4px] transition-colors"
              >
                01 Ring Size Finder
              </a>
              <a
                href="#measure-home"
                className="px-4 py-2.5 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.4px] text-[#3A2D27] transition-colors"
              >
                02 Measure at Home
              </a>
              <a
                href="#bracelets-bangles"
                className="px-4 py-2.5 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.4px] text-[#3A2D27] transition-colors"
              >
                03 Bracelets &amp; Bangles
              </a>
              <a
                href="#necklaces"
                className="px-4 py-2.5 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.4px] text-[#3A2D27] transition-colors"
              >
                04 Necklace Drape
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-square overflow-hidden rounded-[8px] border border-[#E8DFD8] bg-[#FDFCFB] shadow-[0_14px_36px_rgba(58,45,39,0.08)]">
              <img
                src={RING_FIT_HERO_IMG}
                alt="14K gold emerald solitaire ring and articulated tennis bracelet showing contoured inner shank fit"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-inter font-light text-[12px] text-[#3A2D27]/65 mt-3 text-center">
              Contoured comfort-fit inner band profile &amp; US quarter-size availability
            </p>
          </div>
        </div>
      </section>

      {/* 2. Interactive US Ring Size Finder + Reference Table */}
      <section
        id="ring-finder"
        className="w-full bg-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12 border-b border-[#E8DFD8]"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2.5">
                Interactive Converter
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#3A2D27] leading-tight">
                Find Your Exact US Ring Size
              </h2>
            </div>
            <p className="font-inter font-light text-[13px] text-[#3A2D27]/75 max-w-md">
              Slide to your ruler measurement—or click any row in the chart below—to preview your US, UK, and EU fit live.
            </p>
          </div>

          {/* Interactive Tool Card */}
          <div className="bg-[#F5EFEB] border border-[#E8DFD8] rounded-[8px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
            {/* Left Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* Measure Mode Toggle */}
                <div className="inline-flex rounded-[4px] bg-[#FDFCFB] border border-[#E8DFD8] p-1">
                  <button
                    type="button"
                    onClick={() => handleModeSwitch("circumference")}
                    className={`px-4 py-2 rounded-[3px] font-inter text-[11px] uppercase tracking-[1.2px] font-medium transition-colors ${
                      measureMode === "circumference"
                        ? "bg-[#3A2D27] text-[#FDFCFB]"
                        : "text-[#3A2D27]/75 hover:text-[#3A2D27]"
                    }`}
                  >
                    Finger Circumference
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeSwitch("diameter")}
                    className={`px-4 py-2 rounded-[3px] font-inter text-[11px] uppercase tracking-[1.2px] font-medium transition-colors ${
                      measureMode === "diameter"
                        ? "bg-[#3A2D27] text-[#FDFCFB]"
                        : "text-[#3A2D27]/75 hover:text-[#3A2D27]"
                    }`}
                  >
                    Ring Inside Diameter
                  </button>
                </div>

                {/* Unit Toggle */}
                <div className="inline-flex rounded-[4px] bg-[#FDFCFB] border border-[#E8DFD8] p-1">
                  <button
                    type="button"
                    onClick={() => setUnit("mm")}
                    className={`px-3 py-1.5 rounded-[3px] font-inter text-[11px] uppercase tracking-[1px] font-medium ${
                      unit === "mm"
                        ? "bg-[#3A2D27] text-[#FDFCFB]"
                        : "text-[#3A2D27]/75"
                    }`}
                  >
                    mm
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnit("in")}
                    className={`px-3 py-1.5 rounded-[3px] font-inter text-[11px] uppercase tracking-[1px] font-medium ${
                      unit === "in"
                        ? "bg-[#3A2D27] text-[#FDFCFB]"
                        : "text-[#3A2D27]/75"
                    }`}
                  >
                    inches
                  </button>
                </div>
              </div>

              {/* Slider + Stepper Display */}
              <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[6px] p-6">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div>
                    <span className="block font-inter text-[10px] uppercase tracking-[1.6px] text-[#3A2D27]/55">
                      {measureMode === "diameter"
                        ? "Measured Inside Ring Diameter"
                        : "Measured Finger Circumference"}
                    </span>
                    <span className="block font-cormorant text-[34px] text-[#3A2D27] leading-none mt-1">
                      {displayMeasurement}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease measurement"
                      onClick={() =>
                        setRawValueMm((v) =>
                          Math.max(minMm, Number((v - 0.2).toFixed(1)))
                        )
                      }
                      className="w-9 h-9 rounded-full border border-[#E8DFD8] bg-[#F5EFEB] text-[#3A2D27] flex items-center justify-center hover:border-[#CFA886]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Increase measurement"
                      onClick={() =>
                        setRawValueMm((v) =>
                          Math.min(maxMm, Number((v + 0.2).toFixed(1)))
                        )
                      }
                      className="w-9 h-9 rounded-full border border-[#E8DFD8] bg-[#F5EFEB] text-[#3A2D27] flex items-center justify-center hover:border-[#CFA886]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <input
                  type="range"
                  min={minMm}
                  max={maxMm}
                  step="0.1"
                  value={rawValueMm}
                  onChange={(e) => setRawValueMm(parseFloat(e.target.value))}
                  aria-label="Adjust ring measurement"
                  className="w-full accent-[#3A2D27] cursor-pointer"
                />

                <div className="flex justify-between font-inter text-[11px] text-[#3A2D27]/55 mt-2">
                  <span>
                    {unit === "mm"
                      ? `${minMm} mm (US 3)`
                      : `${(minMm / 25.4).toFixed(2)} in`}
                  </span>
                  <span>
                    {unit === "mm"
                      ? `${maxMm} mm (US 10)`
                      : `${(maxMm / 25.4).toFixed(2)} in`}
                  </span>
                </div>
              </div>

              {/* Fit Guidance Note */}
              <div className="flex items-start gap-2.5 font-inter text-[13px] text-[#3A2D27]/80">
                <Check className="w-4 h-4 text-[#9E7652] shrink-0 mt-0.5" />
                <span>
                  Between two half sizes? Choose the larger size for comfort over warm knuckles, or step up 0.5 size on wide 5 mm+ bands.
                </span>
              </div>
            </div>

            {/* Right Live Scaling Visual Ring Diameter Gauge */}
            <div className="lg:col-span-5 bg-[#FDFCFB] border border-[#CFA886]/50 rounded-[8px] p-7 text-center shadow-[0_8px_28px_rgba(58,45,39,0.06)]">
              <span className="font-inter text-[10px] uppercase tracking-[2px] text-[#9E7652] font-semibold">
                Recommended US Fit
              </span>
              <p className="font-cormorant text-[44px] text-[#3A2D27] leading-tight mt-1">
                {matchedRing.us}
              </p>

              {/* Dynamic Visual Gauge */}
              <div className="h-[164px] flex items-center justify-center my-2">
                <div
                  style={{
                    width: `${ringCirclePx}px`,
                    height: `${ringCirclePx}px`,
                  }}
                  className="rounded-full border-[6px] border-[#CFA886] shadow-[inset_0_0_0_2px_rgba(58,45,39,0.12)] flex flex-col items-center justify-center transition-all duration-200 bg-[#F5EFEB]/55"
                >
                  <span className="font-inter text-[11px] font-semibold text-[#3A2D27]">
                    &empty; {matchedRing.diameter} mm
                  </span>
                  <span className="font-inter text-[9px] uppercase tracking-[1px] text-[#3A2D27]/60">
                    Inside
                  </span>
                </div>
              </div>

              {/* Quick Conversion Strip */}
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#E8DFD8] font-inter">
                <div>
                  <span className="block text-[10px] uppercase tracking-[1.2px] text-[#3A2D27]/55">
                    Circumference
                  </span>
                  <span className="block text-[13px] font-medium text-[#3A2D27] mt-0.5">
                    {matchedRing.circumference} mm
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[1.2px] text-[#3A2D27]/55">
                    UK / AU
                  </span>
                  <span className="block text-[13px] font-medium text-[#3A2D27] mt-0.5">
                    Size {matchedRing.uk}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[1.2px] text-[#3A2D27]/55">
                    EU / ISO
                  </span>
                  <span className="block text-[13px] font-medium text-[#3A2D27] mt-0.5">
                    {matchedRing.eu}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Clickable Full US Ring Reference Chart */}
          <div className="overflow-x-auto border border-[#E8DFD8] rounded-[8px]">
            <table className="w-full text-left border-collapse font-inter text-[13px] sm:text-[14px]">
              <thead>
                <tr className="bg-[#3A2D27] text-[#FDFCFB] text-[11px] uppercase tracking-[1.5px]">
                  <th className="py-4 px-5 font-medium">US Ring Size</th>
                  <th className="py-4 px-5 font-medium">Inside Diameter</th>
                  <th className="py-4 px-5 font-medium">Circumference</th>
                  <th className="py-4 px-5 font-medium">UK / AU</th>
                  <th className="py-4 px-5 font-medium">EU</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DFD8]">
                {US_RING_CHART.map((row) => {
                  const isCurrent = row.us === matchedRing.us;
                  return (
                    <tr
                      key={row.us}
                      onClick={() => handleSelectRow(row)}
                      className={`cursor-pointer transition-colors ${
                        isCurrent
                          ? "bg-[#F5EFEB] font-medium text-[#3A2D27]"
                          : "bg-[#FDFCFB] hover:bg-[#F5EFEB]/55 text-[#3A2D27]/80"
                      }`}
                    >
                      <td className="py-3.5 px-5 font-semibold text-[#3A2D27]">
                        {row.us}
                        {isCurrent ? (
                          <span className="ml-2 font-inter text-[10px] uppercase tracking-[1.2px] text-[#9E7652]">
                            Selected
                          </span>
                        ) : null}
                      </td>
                      <td className="py-3.5 px-5">{row.diameter} mm</td>
                      <td className="py-3.5 px-5">{row.circumference} mm</td>
                      <td className="py-3.5 px-5">{row.uk}</td>
                      <td className="py-3.5 px-5">{row.eu}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Velvet Espresso At-Home Measuring Masterclass + 1st-Year Resizing */}
      <section
        id="measure-home"
        className="w-full bg-[#3A2D27] text-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#CFA886] block mb-2.5">
                At-Home Fitting Guide
              </span>
              <h2 className="font-cormorant font-normal text-[34px] sm:text-[42px] text-[#FDFCFB] leading-tight">
                How to Measure Accurately at Home
              </h2>
            </div>
            <p className="font-inter font-light text-[13px] text-[#E8DFD8]/75 max-w-md">
              Two simple methods using items already on your desk—no plastic sizer kits required.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-[#FDFCFB]/[0.05] border border-[#FDFCFB]/15 rounded-[8px] p-7">
              <span className="font-cormorant italic text-[26px] text-[#CFA886] leading-none block mb-3">
                01
              </span>
              <h3 className="font-cormorant text-[24px] text-[#FDFCFB] font-normal mb-2.5">
                Existing Ring Diameter
              </h3>
              <p className="font-inter font-light text-[14px] text-[#E8DFD8]/80 leading-[1.8]">
                Lay a well-fitting ring flat across a millimeter ruler. Measure straight across the open interior from inner edge to inner edge, excluding the gold metal wall.
              </p>
            </div>

            <div className="bg-[#FDFCFB]/[0.05] border border-[#FDFCFB]/15 rounded-[8px] p-7">
              <span className="font-cormorant italic text-[26px] text-[#CFA886] leading-none block mb-3">
                02
              </span>
              <h3 className="font-cormorant text-[24px] text-[#FDFCFB] font-normal mb-2.5">
                Paper Strip Circumference
              </h3>
              <p className="font-inter font-light text-[14px] text-[#E8DFD8]/80 leading-[1.8]">
                Cut a thin 5 mm non-stretch paper strip. Wrap snugly around the finger base (ensuring it slides over the knuckle), mark the overlap, lay flat, and read millimeters.
              </p>
            </div>

            <div className="bg-[#FDFCFB]/[0.05] border border-[#FDFCFB]/15 rounded-[8px] p-7">
              <span className="font-cormorant italic text-[26px] text-[#CFA886] leading-none block mb-3">
                03
              </span>
              <h3 className="font-cormorant text-[24px] text-[#FDFCFB] font-normal mb-2.5">
                Evening &amp; Wide-Band Rule
              </h3>
              <p className="font-inter font-light text-[14px] text-[#E8DFD8]/80 leading-[1.8]">
                Measure in the evening at room temperature rather than right after cold air or workouts. For wide eternity or statement bands (5 mm+), step up 0.5 US size.
              </p>
            </div>
          </div>

          {/* Complimentary 1st-Year Resizing Banner */}
          <div className="bg-[#FDFCFB] text-[#3A2D27] rounded-[8px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#F5EFEB] border border-[#CFA886]/50 flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5 text-[#9E7652] stroke-[1.5]" />
              </div>
              <div>
                <h3 className="font-cormorant text-[26px] text-[#3A2D27] leading-tight">
                  Complimentary 1st-Year Ring Resizing
                </h3>
                <p className="font-inter font-light text-[13px] sm:text-[14px] text-[#3A2D27]/75 mt-1 max-w-2xl">
                  Planning a surprise engagement proposal? Enjoy one complimentary resize within 1 full US size during your first 12 months (solitaire &amp; non-full-eternity bands).
                </p>
              </div>
            </div>

            <Link
              href="/shipping-warranty"
              className="shrink-0 inline-flex items-center justify-center bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-6 py-3.5 rounded-[2px] transition-colors"
            >
              View Resizing Policy
            </Link>
          </div>
        </div>
      </section>

      {/* 4. US Tennis Bracelets (Inches) & Rigid Hinged Bangles */}
      <section
        id="bracelets-bangles"
        className="w-full bg-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12 border-b border-[#E8DFD8]"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2.5">
                Wrist Proportions
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#3A2D27] leading-tight">
                Tennis Bracelets &amp; Hinged Bangles
              </h2>
            </div>

            {/* Category Toggle */}
            <div className="inline-flex rounded-[4px] bg-[#F5EFEB] border border-[#E8DFD8] p-1 self-start">
              <button
                type="button"
                onClick={() => setBraceletTab("tennis")}
                className={`px-5 py-2.5 rounded-[3px] font-inter text-[11px] uppercase tracking-[1.4px] font-medium transition-colors ${
                  braceletTab === "tennis"
                    ? "bg-[#3A2D27] text-[#FDFCFB]"
                    : "text-[#3A2D27]/75 hover:text-[#3A2D27]"
                }`}
              >
                Tennis Bracelets (Inches)
              </button>
              <button
                type="button"
                onClick={() => setBraceletTab("bangles")}
                className={`px-5 py-2.5 rounded-[3px] font-inter text-[11px] uppercase tracking-[1.4px] font-medium transition-colors ${
                  braceletTab === "bangles"
                    ? "bg-[#3A2D27] text-[#FDFCFB]"
                    : "text-[#3A2D27]/75 hover:text-[#3A2D27]"
                }`}
              >
                Hinged Bangles (mm)
              </button>
            </div>
          </div>

          {braceletTab === "tennis" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TENNIS_BRACELET_SIZES.map((item) => (
                <div
                  key={item.length}
                  className="bg-[#F5EFEB]/75 border border-[#E8DFD8] rounded-[8px] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-3">
                      <span className="font-cormorant text-[34px] text-[#3A2D27] leading-none">
                        {item.length}
                      </span>
                      <span className="font-inter text-[11px] text-[#9E7652] font-medium">
                        {item.cm}
                      </span>
                    </div>
                    <p className="font-inter text-[11px] uppercase tracking-[1.4px] text-[#3A2D27] font-semibold mb-2">
                      {item.wristRange}
                    </p>
                    <p className="font-inter font-light text-[13px] text-[#3A2D27]/75 leading-relaxed">
                      {item.fitNote}
                    </p>
                  </div>
                  <Link
                    href="/shop?category=bracelets"
                    className="inline-flex items-center gap-1.5 font-inter font-medium text-[11px] uppercase tracking-[1.4px] text-[#3A2D27] hover:text-[#9E7652] pt-5 mt-5 border-t border-[#E8DFD8]"
                  >
                    Shop {item.length} Bracelets
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {BANGLE_SIZES.map((b) => (
                <div
                  key={b.size}
                  className="bg-[#F5EFEB]/75 border border-[#E8DFD8] rounded-[8px] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-3">
                      <span className="font-cormorant text-[28px] text-[#3A2D27] leading-none">
                        {b.size}
                      </span>
                      <span className="font-inter text-[12px] text-[#9E7652] font-medium">
                        {b.innerDiameter}
                      </span>
                    </div>
                    <p className="font-inter text-[11px] uppercase tracking-[1.4px] text-[#3A2D27] font-semibold mb-2">
                      Fits up to {b.wristUpTo}
                    </p>
                    <p className="font-inter font-light text-[13px] text-[#3A2D27]/75 leading-relaxed">
                      {b.note}
                    </p>
                  </div>
                  <Link
                    href="/shop?category=bangles"
                    className="inline-flex items-center gap-1.5 font-inter font-medium text-[11px] uppercase tracking-[1.4px] text-[#3A2D27] hover:text-[#9E7652] pt-5 mt-5 border-t border-[#E8DFD8]"
                  >
                    Shop Bangles
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          )}

          <p className="font-inter font-light text-[13px] text-[#3A2D27]/70 mt-6">
            Wrist Fitting Tip: Measure snugly above your wrist bone and add <strong className="font-medium text-[#3A2D27]">0.50&quot; – 0.75&quot;</strong> for articulated diamond tennis bracelets so links drape freely without pinching.
          </p>
        </div>
      </section>

      {/* 5. Architectural Interactive Necklace Layering Guide */}
      <section
        id="necklaces"
        className="w-full bg-[#F5EFEB] py-20 md:py-24 px-6 sm:px-10 lg:px-12"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Interactive Necklace Drop Visualizer + Selector */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2.5">
                Collarbone Drop &amp; Layering
              </span>
              <h2 className="font-cormorant font-normal text-[34px] sm:text-[42px] text-[#3A2D27] leading-tight">
                Choose Your Necklace Length
              </h2>
              <p className="font-inter font-light text-[14px] text-[#3A2D27]/75 mt-2">
                Click any US length below to preview where solitaire pendants sit along the neckline.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 bg-[#FDFCFB] border border-[#E8DFD8] rounded-[8px] p-6 sm:p-7 items-center">
              {/* Minimalist Architectural Collarbone SVG Diagram */}
              <div className="sm:col-span-5 flex flex-col items-center justify-center bg-[#F5EFEB]/70 border border-[#E8DFD8] rounded-[6px] p-5">
                <svg
                  viewBox="0 0 220 225"
                  className="w-full max-w-[200px] h-auto"
                  aria-label="Necklace length placement diagram"
                >
                  {/* Minimalist Neck & Shoulder Silhouette */}
                  <path
                    d="M78,16 L78,56 C78,72 52,88 22,100 L18,215 L202,215 L198,100 C168,88 142,72 142,56 L142,16"
                    fill="#FDFCFB"
                    stroke="#E8DFD8"
                    strokeWidth="2"
                  />
                  {/* Subtle Collarbone Lines */}
                  <path
                    d="M52,92 Q86,102 104,96"
                    fill="none"
                    stroke="#D8C6B8"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M168,92 Q134,102 116,96"
                    fill="none"
                    stroke="#D8C6B8"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />

                  {/* Chain Curves for 14, 16, 18, 20 */}
                  {NECKLACE_LENGTHS.map((n) => {
                    const isSelected = n.id === selectedNecklaceId;
                    return (
                      <g key={n.id}>
                        <path
                          d={`M82,66 Q110,${n.arcY} 138,66`}
                          fill="none"
                          stroke={isSelected ? "#3A2D27" : "#CFA886"}
                          strokeOpacity={isSelected ? 1 : 0.45}
                          strokeWidth={isSelected ? 2.4 : 1.2}
                          strokeDasharray={isSelected ? "none" : "3 3"}
                        />
                        {isSelected ? (
                          <circle
                            cx="110"
                            cy={(66 + n.arcY) / 2 + 8}
                            r="4"
                            fill="#CFA886"
                            stroke="#3A2D27"
                            strokeWidth="1.3"
                          />
                        ) : null}
                      </g>
                    );
                  })}
                </svg>
                <span className="font-inter text-[11px] uppercase tracking-[1.5px] text-[#3A2D27] font-semibold mt-3">
                  Previewing: {activeNecklace.inches} ({activeNecklace.cm})
                </span>
              </div>

              {/* Length Cards Selector */}
              <div className="sm:col-span-7 space-y-2.5">
                {NECKLACE_LENGTHS.map((item) => {
                  const isActive = item.id === selectedNecklaceId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedNecklaceId(item.id)}
                      className={`w-full text-left p-4 rounded-[6px] border transition-all ${
                        isActive
                          ? "bg-[#3A2D27] border-[#3A2D27] text-[#FDFCFB]"
                          : "bg-[#F5EFEB]/55 border-[#E8DFD8] text-[#3A2D27] hover:border-[#CFA886]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-cormorant text-[22px] leading-none">
                          {item.inches}{" "}
                          <span
                            className={`font-inter text-[11px] font-normal ${
                              isActive ? "text-[#CFA886]" : "text-[#9E7652]"
                            }`}
                          >
                            &bull; {item.placement}
                          </span>
                        </span>
                        <span
                          className={`font-inter text-[11px] ${
                            isActive ? "text-[#E8DFD8]/70" : "text-[#3A2D27]/55"
                          }`}
                        >
                          {item.cm}
                        </span>
                      </div>
                      <p
                        className={`font-inter font-light text-[12px] leading-relaxed ${
                          isActive ? "text-[#E8DFD8]/85" : "text-[#3A2D27]/75"
                        }`}
                      >
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/shop?category=necklaces"
                className="inline-flex items-center justify-center bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Shop Necklaces &amp; Pendants
              </Link>
              <Link
                href="/custom-order"
                className="inline-flex items-center justify-center border border-[#3A2D27] text-[#3A2D27] hover:bg-[#3A2D27] hover:text-[#FDFCFB] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Request Custom Chain Length
              </Link>
            </div>
          </div>

          {/* Right Everyday Lookbook Image */}
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] overflow-hidden rounded-[8px] border border-[#E8DFD8] bg-[#FDFCFB] shadow-[0_14px_36px_rgba(58,45,39,0.08)]">
              <img
                src={NECKLACE_LAYER_IMG}
                alt="14K gold bezel solitaire necklace, diamond studs, and stacked ring on ivory linen"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
