"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Search,
  ExternalLink,
  Check,
  Award,
  FileCheck2,
  ArrowRight,
  Eye,
} from "lucide-react";

const FOLIO_HERO_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/cert-folio-ring.jpg";

const LOUPE_MACRO_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/cert-girdle-loupe.jpg";

const DOSSIER_HOTSPOTS = [
  {
    id: "serial",
    num: "01",
    label: "Report Number & Issue Date",
    sampleValue: "LG649208134 (Sample Format)",
    explanation:
      "Every IGI or GIA graded diamond is assigned a permanent alphanumeric dossier ID. Entering this exact number on the laboratory's official verification portal displays the full digital grading record.",
    checklist: [
      "Matches both the printed folio and official lab registry",
      "Shows issue city, date, and shape classification",
    ],
  },
  {
    id: "inscription",
    num: "02",
    label: "Microscopic Girdle Laser Inscription",
    sampleValue: "LABGROWN IGI LG649208134",
    explanation:
      "Using a cold precision laser, the laboratory microscopically engraves the report number onto the diamond's outer girdle edge—invisible to the naked eye, yet crystal clear under a 10x–20x jeweler's loupe.",
    checklist: [
      "Impossible to polish away during routine cleaning",
      "Confirms your stone inside the ring matches its paperwork",
    ],
  },
  {
    id: "fourcs",
    num: "03",
    label: "Carat, Color & Eye-Clean Clarity",
    sampleValue: "2.04 ct · E Color · VVS2",
    explanation:
      "Lists verified carat weight to two decimal places alongside independent Color (D–H) and Clarity (IF–VS1+) grades assessed under standardized studio illumination.",
    checklist: [
      "Blush & Brilliance centers target D–F Color & VVS2–VS1+ Clarity",
      "Independent grading eliminates optimistic retail grade inflation",
    ],
  },
  {
    id: "proportions",
    num: "04",
    label: "Millimeter Spread & Cut Symmetry",
    sampleValue: "10.12 × 7.05 × 4.38 mm · Ideal / Ex",
    explanation:
      "Exact length, width, depth, table percentage, and polish/symmetry grades prove how accurately the diamond returns light—critical for maximizing brilliance on ovals, rounds, and emerald cuts.",
    checklist: [
      "Excellent Polish & Symmetry keep facets mirror-bright",
      "Depth & Table balance eliminates dead center 'windowing'",
    ],
  },
  {
    id: "growth",
    num: "05",
    label: "Cultivation Method & Purity Comments",
    sampleValue: "Type IIa · CVD Grown · No Treatments",
    explanation:
      "Confirms the stone's laboratory growth origin (CVD or HPHT) and Type IIa chemical carbon purity classification, accepted worldwide by US appraisers and fine-jewelry insurers.",
    checklist: [
      "Recognized nationwide by Jewelers Mutual® & US insurers",
      "Full disclosure of any post-growth refinement",
    ],
  },
];

const COVERAGE_TIERS = [
  {
    badge: "Individual Stone Dossier",
    title: "Engagement Solitaires & Center Stones",
    details:
      "All center lab-grown diamonds 0.50 ct and above in engagement rings, bridal sets, and solitaire pendants ship with an individual serialized IGI or GIA grading report plus matching laser girdle inscription.",
    included: [
      "Printed archival lab report folio",
      "Exact 4Cs + millimeter dimensions diagram",
      "Laser-inscribed report serial on diamond edge",
    ],
  },
  {
    badge: "Matched Pair Verification",
    title: "Diamond Stud Earrings & Three-Stone Pieces",
    details:
      "Matched pairs (0.50 ct per ear and above) include serialized certification or matched Blush & Brilliance gemological grade verification confirming aligned diameter, color, and eye-clean clarity.",
    included: [
      "Verified color & cut match across left/right pairs",
      "Total carat weight & solid 14K/18K gold hallmark record",
      "Appraisal-ready commercial invoice for US insurance",
    ],
  },
  {
    badge: "Finished Jewelry Dossier",
    title: "Tennis Bracelets, Pavé Bands & Everyday Fine",
    details:
      "Multi-stone designs crafted with calibrated 1.5 mm–3.0 mm melee diamonds include a Blush & Brilliance Spec & Purity Certificate documenting total diamond carat weight, DEF–F / VS+ spec, and hallmarked gold alloy.",
    included: [
      "Certified total diamond carat weight & melee grade",
      "Solid recycled 14K, 18K Gold, or Platinum assay mark",
      "Protected under 30-day complimentary US returns",
    ],
  },
];

export default function CertificatePortal() {
  const [activeHotspotId, setActiveHotspotId] = useState("serial");
  const [labChoice, setLabChoice] = useState("IGI");
  const [reportInput, setReportInput] = useState("");
  const [lookupFeedback, setLookupFeedback] = useState("");

  const activeHotspot =
    DOSSIER_HOTSPOTS.find((h) => h.id === activeHotspotId) || DOSSIER_HOTSPOTS[0];

  const handleLaunchLookup = (e) => {
    e.preventDefault();
    const cleaned = reportInput.trim().replace(/\s+/g, "");
    if (!cleaned) {
      setLookupFeedback("Enter a report number first, or click Fill Sample ID to see how verification works.");
      return;
    }

    setLookupFeedback("");
    const targetUrl =
      labChoice === "IGI"
        ? `https://www.igi.org/verify-your-report/?r=${encodeURIComponent(cleaned)}`
        : `https://www.gia.edu/report-check?reportno=${encodeURIComponent(cleaned)}`;

    window.open(targetUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* 1. Trust-First Velvet Espresso Masthead */}
      <section className="w-full bg-[#3A2D27] text-[#FDFCFB] py-16 md:py-22 px-6 sm:px-10 lg:px-12 border-b border-[#4E3D35]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 mb-5">
              <Award className="w-4 h-4 text-[#CFA886]" />
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#CFA886]">
                IGI &amp; GIA Certification Standards
              </span>
            </div>

            <h1 className="font-cormorant font-normal text-[42px] sm:text-[54px] lg:text-[60px] text-[#FDFCFB] leading-[1.06]">
              Independently Graded.
              <span className="block italic text-[#CFA886]">
                Laser Inscribed.
              </span>
            </h1>

            <p className="font-inter font-light text-[15px] sm:text-[16px] text-[#E8DFD8]/85 leading-[1.85] mt-5 max-w-xl">
              Transparency sits at the center of fine jewelry. Learn how to read every section of an IGI lab-grown diamond dossier, match your stone&apos;s girdle laser serial, and launch live official laboratory verification in seconds.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <a
                href="#sample-dossier"
                className="inline-flex items-center justify-center bg-[#FDFCFB] text-[#3A2D27] hover:bg-[#F5EFEB] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Inspect Sample Report
              </a>
              <a
                href="#verify-report"
                className="inline-flex items-center gap-2 border border-[#CFA886] text-[#FDFCFB] hover:bg-[#CFA886] hover:text-[#3A2D27] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Verify Report Number
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-[8px] border border-[#CFA886]/25 shadow-[0_24px_56px_rgba(0,0,0,0.3)]">
              <img
                src={FOLIO_HERO_URL}
                alt="14K yellow gold oval diamond ring resting on archival cotton certificate folio beside velvet box and brass loupe"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive "How to Read an IGI Report" Dossier Explorer */}
      <section
        id="sample-dossier"
        className="w-full bg-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12 border-b border-[#E8DFD8]"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2.5">
              Interactive Dossier Walkthrough
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#3A2D27] leading-[1.12]">
              How to Read Your Diamond Report
            </h2>
            <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#3A2D27]/75 mt-3">
              Select any highlighted section on this illustrative IGI Lab-Grown Diamond Report to see what gemologists verify before grading a stone.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Archival Visual Sample Report */}
            <div className="lg:col-span-6 bg-[#F5EFEB] border border-[#CFA886]/50 rounded-[8px] p-6 sm:p-8 shadow-[0_12px_36px_rgba(58,45,39,0.06)]">
              <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[6px] p-6 sm:p-7">
                {/* Report Masthead */}
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E8DFD8]">
                  <div>
                    <p className="font-inter text-[10px] uppercase tracking-[2px] text-[#9E7652] font-semibold">
                      Illustrative Laboratory Dossier
                    </p>
                    <h3 className="font-cormorant text-[26px] text-[#3A2D27] leading-tight mt-0.5">
                      Laboratory Grown Diamond Report
                    </h3>
                  </div>
                  <FileCheck2 className="w-6 h-6 text-[#9E7652] shrink-0 stroke-[1.5]" />
                </div>

                {/* Clickable Dossier Field Rows */}
                <div className="divide-y divide-[#E8DFD8] mt-3">
                  {DOSSIER_HOTSPOTS.map((spot) => {
                    const isActive = spot.id === activeHotspotId;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveHotspotId(spot.id)}
                        className={`w-full text-left py-4 px-3 -mx-3 rounded-[4px] flex items-center justify-between gap-4 transition-colors ${
                          isActive
                            ? "bg-[#3A2D27] text-[#FDFCFB]"
                            : "hover:bg-[#F5EFEB]/80 text-[#3A2D27]"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`font-cormorant italic text-[18px] shrink-0 ${
                              isActive ? "text-[#CFA886]" : "text-[#9E7652]"
                            }`}
                          >
                            {spot.num}
                          </span>
                          <div className="min-w-0">
                            <span
                              className={`block font-inter text-[10px] uppercase tracking-[1.4px] ${
                                isActive ? "text-[#E8DFD8]/70" : "text-[#3A2D27]/55"
                              }`}
                            >
                              {spot.label}
                            </span>
                            <span className="block font-inter font-medium text-[13px] truncate mt-0.5">
                              {spot.sampleValue}
                            </span>
                          </div>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? "text-[#CFA886]" : "text-[#3A2D27]/35"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Active Callout Explanation Panel */}
            <div className="lg:col-span-6 bg-[#FDFCFB] border border-[#E8DFD8] rounded-[8px] p-7 sm:p-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5EFEB] border border-[#E8DFD8] font-inter text-[11px] uppercase tracking-[1.4px] text-[#9E7652] font-medium mb-4">
                <span>Callout {activeHotspot.num}</span>
              </div>

              <h3 className="font-cormorant text-[32px] text-[#3A2D27] font-normal leading-tight">
                {activeHotspot.label}
              </h3>

              <p className="font-inter text-[13px] font-medium text-[#9E7652] mt-2">
                Specimen Reading: {activeHotspot.sampleValue}
              </p>

              <p className="font-inter font-light text-[15px] text-[#3A2D27]/80 leading-[1.85] mt-5">
                {activeHotspot.explanation}
              </p>

              <div className="mt-7 pt-6 border-t border-[#E8DFD8] space-y-3">
                <p className="font-inter text-[10px] uppercase tracking-[1.8px] text-[#3A2D27]/55 font-semibold">
                  Why This Matters When Unboxing
                </p>
                {activeHotspot.checklist.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 font-inter text-[14px] text-[#3A2D27]/85"
                  >
                    <Check className="w-4 h-4 text-[#9E7652] shrink-0 mt-1" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Direct IGI & GIA Online Verifier + Loupe Macro Tip */}
      <section
        id="verify-report"
        className="w-full bg-[#F5EFEB] py-20 md:py-24 px-6 sm:px-10 lg:px-12 border-b border-[#E8DFD8]"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Square Loupe Macro + Girdle Note */}
          <div className="lg:col-span-5 space-y-4">
            <div className="aspect-square overflow-hidden rounded-[8px] border border-[#E8DFD8] bg-[#FDFCFB] shadow-[0_14px_36px_rgba(58,45,39,0.08)]">
              <img
                src={LOUPE_MACRO_URL}
                alt="Loose emerald-cut and round brilliant diamonds beside brushed brass 10x jeweler loupe and tweezers"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[6px] p-4 flex items-start gap-3">
              <Eye className="w-4 h-4 text-[#9E7652] shrink-0 mt-0.5" />
              <p className="font-inter font-light text-[12px] text-[#3A2D27]/75 leading-relaxed">
                <strong className="font-medium text-[#3A2D27]">Girdle Inscription Tip:</strong> Under a 10x–20x jeweler loupe angled along the stone&apos;s outer edge, you can spot your unique laser serial etched microscopically along the diamond perimeter.
              </p>
            </div>
          </div>

          {/* Right Official Lab Verification Launcher */}
          <div className="lg:col-span-7 bg-[#FDFCFB] border border-[#E8DFD8] rounded-[8px] p-7 sm:p-10 shadow-[0_12px_36px_rgba(58,45,39,0.05)]">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2.5">
              Official Registry Lookup
            </span>
            <h2 className="font-cormorant font-normal text-[34px] sm:text-[42px] text-[#3A2D27] leading-tight">
              Verify Your Certificate Online
            </h2>
            <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#3A2D27]/75 leading-[1.8] mt-3 mb-7">
              Select your diamond&apos;s issuing laboratory, enter the alphanumeric report serial printed on your dossier or invoice, and verify directly on the lab&apos;s official global registry.
            </p>

            {/* Lab Selector */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              <button
                type="button"
                onClick={() => {
                  setLabChoice("IGI");
                  setLookupFeedback("");
                }}
                className={`py-3 px-4 rounded-[4px] border font-inter text-[12px] uppercase tracking-[1.4px] font-medium transition-colors ${
                  labChoice === "IGI"
                    ? "bg-[#3A2D27] text-[#FDFCFB] border-[#3A2D27]"
                    : "bg-[#F5EFEB] text-[#3A2D27] border-[#E8DFD8] hover:border-[#CFA886]"
                }`}
              >
                IGI (igi.org)
              </button>
              <button
                type="button"
                onClick={() => {
                  setLabChoice("GIA");
                  setLookupFeedback("");
                }}
                className={`py-3 px-4 rounded-[4px] border font-inter text-[12px] uppercase tracking-[1.4px] font-medium transition-colors ${
                  labChoice === "GIA"
                    ? "bg-[#3A2D27] text-[#FDFCFB] border-[#3A2D27]"
                    : "bg-[#F5EFEB] text-[#3A2D27] border-[#E8DFD8] hover:border-[#CFA886]"
                }`}
              >
                GIA (gia.edu)
              </button>
            </div>

            <form onSubmit={handleLaunchLookup} className="space-y-4">
              <div>
                <label
                  htmlFor="report-serial-input"
                  className="block font-inter text-[11px] uppercase tracking-[1.4px] text-[#3A2D27]/70 mb-2"
                >
                  {labChoice} Report Number
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-grow">
                    <Search className="w-4 h-4 text-[#3A2D27]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="report-serial-input"
                      type="text"
                      value={reportInput}
                      onChange={(e) => {
                        setReportInput(e.target.value);
                        if (lookupFeedback) setLookupFeedback("");
                      }}
                      placeholder={
                        labChoice === "IGI"
                          ? "e.g. LG649208134"
                          : "e.g. 2491085321"
                      }
                      className="w-full pl-10 pr-4 py-3.5 rounded-[4px] border border-[#E8DFD8] bg-[#FDFCFB] font-inter text-[14px] text-[#3A2D27] focus:outline-none focus:border-[#CFA886]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[12px] uppercase tracking-[1.6px] px-6 py-3.5 rounded-[4px] transition-colors shrink-0"
                  >
                    Open {labChoice} Lookup
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
                {lookupFeedback ? (
                  <p className="font-inter text-[12px] text-[#9E7652] mt-2">
                    {lookupFeedback}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setReportInput(
                      labChoice === "IGI" ? "LG649208134" : "2491085321"
                    );
                    setLookupFeedback("");
                  }}
                  className="font-inter text-[12px] text-[#9E7652] hover:underline"
                >
                  Fill illustrative {labChoice} sample format
                </button>
                <a
                  href={
                    labChoice === "IGI"
                      ? "https://www.igi.org/verify-your-report/"
                      : "https://www.gia.edu/report-check-landing"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-inter text-[12px] text-[#3A2D27]/70 hover:text-[#3A2D27]"
                >
                  Visit {labChoice === "IGI" ? "igi.org" : "gia.edu"} directly
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 4. Certification Coverage by Jewelry Category + US Insurance Info */}
      <section className="w-full bg-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2.5">
              Documentation By Piece Type
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[42px] text-[#3A2D27] leading-tight">
              What Arrives Inside Your Velvet Box
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-14">
            {COVERAGE_TIERS.map((tier) => (
              <div
                key={tier.title}
                className="bg-[#F5EFEB]/75 border border-[#E8DFD8] rounded-[8px] p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex px-3 py-1 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] font-inter text-[10px] uppercase tracking-[1.5px] text-[#9E7652] font-medium mb-4">
                    {tier.badge}
                  </span>
                  <h3 className="font-cormorant text-[25px] text-[#3A2D27] font-normal mb-3 leading-snug">
                    {tier.title}
                  </h3>
                  <p className="font-inter font-light text-[14px] text-[#3A2D27]/78 leading-[1.78] mb-6">
                    {tier.details}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E8DFD8] space-y-2.5">
                  {tier.included.map((pt) => (
                    <div
                      key={pt}
                      className="flex items-start gap-2 font-inter text-[13px] text-[#3A2D27]/85"
                    >
                      <Check className="w-3.5 h-3.5 text-[#9E7652] shrink-0 mt-1" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* US Insurance Appraisal Callout + Closing Shop/Custom Buttons */}
          <div className="bg-[#F5EFEB] border border-[#E8DFD8] rounded-[8px] p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-11 h-11 rounded-full bg-[#3A2D27] text-[#CFA886] flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5 stroke-[1.5]" />
              </div>
              <div>
                <h3 className="font-cormorant text-[26px] sm:text-[28px] text-[#3A2D27] leading-tight">
                  Ready for US Jewelry Insurance &amp; Appraisals
                </h3>
                <p className="font-inter font-light text-[13px] sm:text-[14px] text-[#3A2D27]/75 leading-relaxed mt-1.5">
                  Keep your physical certificate safe—your serialized IGI/GIA report paired with our itemized order invoice provides the exact specifications needed by Jewelers Mutual®, BriteCo®, or US homeowners scheduled personal-property policies.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Browse Certified Jewelry
              </Link>
              <Link
                href="/custom-order"
                className="inline-flex items-center justify-center border border-[#3A2D27] text-[#3A2D27] hover:bg-[#3A2D27] hover:text-[#FDFCFB] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Start a Custom Design
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
