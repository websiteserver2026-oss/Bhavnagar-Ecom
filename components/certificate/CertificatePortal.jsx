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
  ZoomIn,
} from "lucide-react";

const FOLIO_HERO_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/cert-folio-ring.jpg";

const LOUPE_MACRO_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/cert-girdle-loupe.jpg";

const HERO_STANDARDS = [
  { label: "Grading Labs", value: "IGI & GIA Serialized" },
  { label: "Center Stones", value: "0.50 ct+ Individual Report" },
  { label: "Girdle Engraving", value: "10x–20x Microscopic ID" },
  { label: "US Insurance", value: "Jewelers Mutual® Ready" },
];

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
      "Confirms your stone inside the setting matches its paperwork",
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

const SAMPLE_SPECIMENS = [
  {
    id: "oval-igi",
    label: "2.04 ct Oval · IGI",
    lab: "IGI",
    serial: "LG649208134",
    specNote: "Illustrative IGI format: Oval Brilliant · 2.04 ct · E Color · VVS2 · Ideal Symmetry",
  },
  {
    id: "round-igi",
    label: "1.50 ct Round · IGI",
    lab: "IGI",
    serial: "LG618472905",
    specNote: "Illustrative IGI format: Round Brilliant · 1.50 ct · D Color · VVS1 · Ideal Cut",
  },
  {
    id: "emerald-gia",
    label: "2.52 ct Emerald · GIA",
    lab: "GIA",
    serial: "2491085321",
    specNote: "Illustrative GIA format: Step-Cut Emerald · 2.52 ct · F Color · VS1 · Ex Polish",
  },
];

const COVERAGE_TIERS = [
  {
    index: "01",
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
    index: "02",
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
    index: "03",
    badge: "Finished Jewelry Dossier",
    title: "Tennis Bracelets, Pavé Bands & Everyday Fine",
    details:
      "Multi-stone designs crafted with calibrated 1.5 mm–3.0 mm melee diamonds include a Blush & Brilliance Spec & Purity Certificate documenting total diamond carat weight, D–F / VS+ spec, and hallmarked gold alloy.",
    included: [
      "Certified total diamond carat weight & melee grade",
      "Solid recycled 14K, 18K Gold, or Platinum assay mark",
      "Protected under 30-day complimentary US returns",
    ],
  },
];

export default function CertificatePortal() {
  const [activeHotspotId, setActiveHotspotId] = useState("serial");
  const [loupeZoomed, setLoupeZoomed] = useState(true);
  const [labChoice, setLabChoice] = useState("IGI");
  const [reportInput, setReportInput] = useState("");
  const [activeSpecimenNote, setActiveSpecimenNote] = useState("");
  const [lookupFeedback, setLookupFeedback] = useState("");

  const activeHotspot =
    DOSSIER_HOTSPOTS.find((h) => h.id === activeHotspotId) || DOSSIER_HOTSPOTS[0];

  const handleSelectSpecimen = (specimen) => {
    setLabChoice(specimen.lab);
    setReportInput(specimen.serial);
    setActiveSpecimenNote(specimen.specNote);
    setLookupFeedback("");
  };

  const handleLaunchLookup = (e) => {
    e.preventDefault();
    const cleaned = reportInput.trim().replace(/\s+/g, "");
    if (!cleaned) {
      setLookupFeedback(
        "Enter a report number first, or select one of the sample format pills below."
      );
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
      {/* 1. Atelier Noir Masthead (Full-Width) */}
      <section className="w-full bg-[#161210] text-[#FDFCFB] py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#2D2622]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 min-w-0">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <Award className="w-4 h-4 text-[#D6B58B]" />
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#D6B58B]">
                IGI &amp; GIA Certification Standards
              </span>
            </div>

            <h1 className="font-cormorant font-normal text-[40px] sm:text-[52px] lg:text-[62px] text-[#FDFCFB] leading-[1.04]">
              Independently Graded.
              <span className="block italic text-[#D6B58B]">
                Laser Inscribed.
              </span>
            </h1>

            <p className="font-inter font-light text-[14px] sm:text-[16px] text-[#EFE8DF]/80 leading-[1.82] mt-5 max-w-2xl">
              Transparency sits at the heart of modern fine jewelry. Explore every line of an IGI lab-grown diamond dossier, preview microscopic girdle laser engraving, and verify any report serial directly against global laboratory registries.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mt-7">
              <a
                href="#sample-dossier"
                className="inline-flex items-center justify-center bg-[#FDFCFB] text-[#161210] hover:bg-[#EFE8DF] font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Inspect Sample Report
              </a>
              <a
                href="#verify-report"
                className="inline-flex items-center gap-2 border border-[#D6B58B]/60 text-[#FDFCFB] hover:bg-[#D6B58B] hover:text-[#161210] font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Verify Report Number
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-9 pt-7 border-t border-[#FDFCFB]/12">
              {HERO_STANDARDS.map((item) => (
                <div key={item.label} className="min-w-0">
                  <span className="block font-inter text-[10px] uppercase tracking-[1.6px] text-[#D6B58B]/85">
                    {item.label}
                  </span>
                  <span className="block font-cormorant text-[18px] sm:text-[19px] text-[#FDFCFB] mt-1 leading-snug">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <div className="relative aspect-[16/11] lg:aspect-[4/3] overflow-hidden rounded-[4px] border border-[#D6B58B]/25 shadow-[0_24px_56px_rgba(0,0,0,0.42)]">
              <img
                src={FOLIO_HERO_URL}
                alt="14K yellow gold oval diamond ring resting on archival cotton certificate folio beside velvet box and brass loupe"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-[#161210]/90 via-[#161210]/45 to-transparent">
                <p className="font-inter text-[10px] uppercase tracking-[2px] text-[#D6B58B]">
                  Archival Dossier Folio · Every 0.50 ct+ Center Stone
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Atelier Emerald Interactive Sample Dossier Walkthrough */}
      <section
        id="sample-dossier"
        className="w-full bg-[#182C25] text-[#FDFCFB] py-16 lg:py-22 px-4 sm:px-6 lg:px-8 border-b border-[#253D34]"
      >
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#FDFCFB]/15">
            <div className="max-w-2xl">
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#D6B58B] block mb-2.5">
                Interactive Dossier Walkthrough
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[46px] text-[#FDFCFB] leading-[1.08]">
                How to Read Your Diamond Report
              </h2>
            </div>
            <p className="font-inter font-light text-[14px] text-[#EFE8DF]/80 max-w-md leading-[1.75]">
              Select any line item on this illustrative IGI Laboratory Grown Diamond Report to examine what gemologists measure, laser-engrave, and seal inside your folio.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
            {/* Left Archival Warm Travertine Certificate Sheet */}
            <div className="lg:col-span-6 bg-[#EFE8DF] text-[#161210] rounded-[4px] p-5 sm:p-7 border border-[#D6B58B]/55 shadow-[0_20px_50px_rgba(0,0,0,0.28)] min-w-0">
              <div className="bg-[#FDFCFB] border border-[#161210]/12 rounded-[3px] p-5 sm:p-7 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#161210]/12">
                    <div>
                      <p className="font-inter text-[10px] uppercase tracking-[2.2px] text-[#8E6642] font-semibold">
                        Illustrative Laboratory Dossier
                      </p>
                      <h3 className="font-cormorant text-[26px] sm:text-[30px] text-[#161210] leading-tight mt-0.5">
                        Laboratory Grown Diamond Report
                      </h3>
                    </div>
                    <FileCheck2 className="w-6 h-6 text-[#8E6642] shrink-0 stroke-[1.5]" />
                  </div>

                  {/* Clickable Dossier Field Rows */}
                  <div className="divide-y divide-[#E4DBD2] mt-2">
                    {DOSSIER_HOTSPOTS.map((spot) => {
                      const isActive = spot.id === activeHotspotId;
                      return (
                        <button
                          key={spot.id}
                          type="button"
                          onClick={() => setActiveHotspotId(spot.id)}
                          className={`w-full text-left py-4 px-3.5 rounded-[3px] flex items-center justify-between gap-4 transition-colors my-1 ${
                            isActive
                              ? "bg-[#182C25] text-[#FDFCFB]"
                              : "hover:bg-[#F7F3EE] text-[#161210]"
                          }`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span
                              className={`font-cormorant italic text-[19px] shrink-0 ${
                                isActive ? "text-[#D6B58B]" : "text-[#8E6642]"
                              }`}
                            >
                              {spot.num}
                            </span>
                            <div className="min-w-0">
                              <span
                                className={`block font-inter text-[10px] uppercase tracking-[1.5px] ${
                                  isActive ? "text-[#EFE8DF]/70" : "text-[#161210]/55"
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
                              isActive ? "text-[#D6B58B]" : "text-[#161210]/35"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#E4DBD2] flex flex-wrap items-center justify-between gap-2 text-[11px] font-inter text-[#161210]/60">
                  <span>Tap any section 01–05 to inspect criteria</span>
                  <span className="uppercase tracking-[1.5px] text-[#8E6642] font-medium">
                    IGI / GIA Registry Match
                  </span>
                </div>
              </div>
            </div>

            {/* Right Active Callout Breakdown + 10x Girdle Loupe Preview */}
            <div className="lg:col-span-6 bg-[#13231D] border border-[#FDFCFB]/15 rounded-[4px] p-6 sm:p-9 flex flex-col justify-between min-w-0">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] bg-[#FDFCFB]/8 border border-[#D6B58B]/35 font-inter text-[10px] uppercase tracking-[1.8px] text-[#D6B58B] font-medium mb-4">
                  <span>Callout {activeHotspot.num}</span>
                  <span>·</span>
                  <span>Gemologist Note</span>
                </div>

                <h3 className="font-cormorant text-[32px] sm:text-[38px] text-[#FDFCFB] font-normal leading-tight">
                  {activeHotspot.label}
                </h3>

                <p className="font-inter text-[13px] font-medium text-[#D6B58B] mt-2">
                  Specimen Reading: {activeHotspot.sampleValue}
                </p>

                <p className="font-inter font-light text-[15px] text-[#EFE8DF]/85 leading-[1.85] mt-5">
                  {activeHotspot.explanation}
                </p>

                <div className="mt-7 pt-6 border-t border-[#FDFCFB]/12 space-y-3">
                  <p className="font-inter text-[10px] uppercase tracking-[1.8px] text-[#D6B58B] font-semibold">
                    Why This Matters When Unboxing
                  </p>
                  {activeHotspot.checklist.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 font-inter text-[14px] text-[#FDFCFB]/88"
                    >
                      <Check className="w-4 h-4 text-[#D6B58B] shrink-0 mt-1" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive 10x Girdle Laser Inscription Preview */}
              <div className="mt-8 pt-6 border-t border-[#FDFCFB]/15">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="inline-flex items-center gap-2">
                    <ZoomIn className="w-4 h-4 text-[#D6B58B]" />
                    <span className="font-inter text-[10px] uppercase tracking-[1.8px] text-[#D6B58B] font-semibold">
                      10x Girdle Laser Inscription Preview
                    </span>
                  </div>

                  <div className="inline-flex rounded-[2px] border border-[#FDFCFB]/20 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setLoupeZoomed(false)}
                      className={`px-3 py-1 font-inter text-[10px] uppercase tracking-[1.4px] transition-colors ${
                        !loupeZoomed
                          ? "bg-[#FDFCFB] text-[#161210] font-medium"
                          : "bg-transparent text-[#EFE8DF]/75 hover:text-[#FDFCFB]"
                      }`}
                    >
                      Naked Eye
                    </button>
                    <button
                      type="button"
                      onClick={() => setLoupeZoomed(true)}
                      className={`px-3 py-1 font-inter text-[10px] uppercase tracking-[1.4px] transition-colors ${
                        loupeZoomed
                          ? "bg-[#D6B58B] text-[#161210] font-medium"
                          : "bg-transparent text-[#EFE8DF]/75 hover:text-[#FDFCFB]"
                      }`}
                    >
                      10x Loupe Angle
                    </button>
                  </div>
                </div>

                <div className="bg-[#161210] border border-[#D6B58B]/30 rounded-[3px] px-4 py-4 flex items-center justify-between gap-4 overflow-hidden">
                  <div className="min-w-0">
                    <p
                      className={`font-mono transition-all duration-300 whitespace-nowrap ${
                        loupeZoomed
                          ? "text-[14px] sm:text-[16px] tracking-[0.22em] text-[#FDFCFB] opacity-100"
                          : "text-[9px] tracking-[0.06em] text-[#EFE8DF]/30 blur-[0.7px]"
                      }`}
                    >
                      LABGROWN IGI LG649208134
                    </p>
                    <p className="font-inter text-[11px] text-[#EFE8DF]/65 mt-1.5">
                      {loupeZoomed
                        ? "Under 10x–20x loupe: crisp cold-laser serial etched cleanly onto the outer diamond girdle."
                        : "To the naked eye: microscopic inscription remains completely invisible while worn."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Silk Linen Official IGI & GIA Online Verifier */}
      <section
        id="verify-report"
        className="w-full bg-[#F7F3EE] py-16 lg:py-22 px-4 sm:px-6 lg:px-8 border-b border-[#E5DDD3]"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Macro Image + Girdle Inspection Tip */}
          <div className="lg:col-span-5 space-y-4 min-w-0">
            <div className="aspect-[4/3] lg:aspect-square overflow-hidden rounded-[4px] border border-[#D9CFC4] bg-[#FDFCFB] shadow-[0_18px_42px_rgba(22,18,16,0.08)]">
              <img
                src={LOUPE_MACRO_URL}
                alt="Loose emerald-cut and round brilliant diamonds beside brushed brass 10x jeweler loupe and tweezers"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-[#EFE8DF] border border-[#D9CFC4] rounded-[4px] p-4 flex items-start gap-3">
              <Eye className="w-4 h-4 text-[#8E6642] shrink-0 mt-0.5" />
              <p className="font-inter font-light text-[12px] text-[#161210]/80 leading-relaxed">
                <strong className="font-medium text-[#161210]">Girdle Inspection Tip:</strong> Angle a 10x–20x jeweler&apos;s loupe along the stone&apos;s outer edge under warm light to read your serialized IGI or GIA laser number.
              </p>
            </div>
          </div>

          {/* Right Official Lab Verification Launcher */}
          <div className="lg:col-span-7 bg-[#FDFCFB] border border-[#E5DDD3] rounded-[4px] p-6 sm:p-10 shadow-[0_14px_40px_rgba(22,18,16,0.05)] min-w-0">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#8E6642] block mb-2.5">
              Official Registry Lookup
            </span>
            <h2 className="font-cormorant font-normal text-[34px] sm:text-[44px] text-[#161210] leading-tight">
              Verify Your Certificate Online
            </h2>
            <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#161210]/75 leading-[1.8] mt-3 mb-7">
              Select your diamond&apos;s issuing laboratory, enter the alphanumeric report serial printed on your dossier or invoice, and verify directly on the lab&apos;s official global database.
            </p>

            {/* Lab Selector */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              <button
                type="button"
                onClick={() => {
                  setLabChoice("IGI");
                  setLookupFeedback("");
                }}
                className={`py-3.5 px-4 rounded-[2px] border font-inter text-[11px] uppercase tracking-[1.6px] font-medium transition-colors ${
                  labChoice === "IGI"
                    ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25]"
                    : "bg-[#F7F3EE] text-[#161210] border-[#D9CFC4] hover:border-[#8E6642]"
                }`}
              >
                IGI Registry (igi.org)
              </button>
              <button
                type="button"
                onClick={() => {
                  setLabChoice("GIA");
                  setLookupFeedback("");
                }}
                className={`py-3.5 px-4 rounded-[2px] border font-inter text-[11px] uppercase tracking-[1.6px] font-medium transition-colors ${
                  labChoice === "GIA"
                    ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25]"
                    : "bg-[#F7F3EE] text-[#161210] border-[#D9CFC4] hover:border-[#8E6642]"
                }`}
              >
                GIA Registry (gia.edu)
              </button>
            </div>

            <form onSubmit={handleLaunchLookup} className="space-y-4">
              <div>
                <label
                  htmlFor="report-serial-input"
                  className="block font-inter text-[10px] uppercase tracking-[1.8px] text-[#161210]/70 font-medium mb-2"
                >
                  {labChoice} Report Serial Number
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-grow">
                    <Search className="w-4 h-4 text-[#161210]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="report-serial-input"
                      type="text"
                      value={reportInput}
                      onChange={(e) => {
                        setReportInput(e.target.value);
                        setActiveSpecimenNote("");
                        if (lookupFeedback) setLookupFeedback("");
                      }}
                      placeholder={
                        labChoice === "IGI"
                          ? "e.g. LG649208134"
                          : "e.g. 2491085321"
                      }
                      className="w-full pl-10 pr-4 py-3.5 rounded-[2px] border border-[#D9CFC4] bg-[#FDFCFB] font-inter text-[14px] text-[#161210] focus:outline-none focus:border-[#182C25]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#161210] text-[#FDFCFB] hover:bg-[#182C25] font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-7 py-3.5 rounded-[2px] transition-colors shrink-0"
                  >
                    Open {labChoice} Lookup
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>

                {lookupFeedback ? (
                  <p className="font-inter text-[12px] text-[#8E6642] mt-2">
                    {lookupFeedback}
                  </p>
                ) : activeSpecimenNote ? (
                  <p className="font-inter text-[12px] text-[#182C25] mt-2 bg-[#EFE8DF] px-3 py-2 rounded-[2px]">
                    {activeSpecimenNote}
                  </p>
                ) : null}
              </div>

              {/* Sample Specimen Format Chips */}
              <div className="pt-3 border-t border-[#E5DDD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-[#161210]/55 mr-1">
                    Try Sample Format:
                  </span>
                  {SAMPLE_SPECIMENS.map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => handleSelectSpecimen(sp)}
                      className="px-3 py-1.5 rounded-[2px] border border-[#D9CFC4] bg-[#F7F3EE] hover:border-[#182C25] hover:bg-[#EFE8DF] font-inter text-[11px] text-[#161210] transition-colors"
                    >
                      {sp.label}
                    </button>
                  ))}
                </div>

                <a
                  href={
                    labChoice === "IGI"
                      ? "https://www.igi.org/verify-your-report/"
                      : "https://www.gia.edu/report-check-landing"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-inter text-[12px] text-[#8E6642] hover:text-[#161210] shrink-0"
                >
                  Visit {labChoice === "IGI" ? "igi.org" : "gia.edu"} directly
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 4. Porcelain Ivory Velvet Box Coverage Grid */}
      <section className="w-full bg-[#FDFCFB] py-16 lg:py-22 px-4 sm:px-6 lg:px-8 border-b border-[#E5DDD3]">
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-7 border-b border-[#E5DDD3]">
            <div>
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#8E6642] block mb-2.5">
                Documentation By Piece Type
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#161210] leading-tight">
                What Arrives Inside Your Velvet Box
              </h2>
            </div>
            <p className="font-inter font-light text-[14px] text-[#161210]/70 max-w-md">
              Every piece ships with clear paperwork tailored to stone size, alloy hallmarking, and US insurance appraisal standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {COVERAGE_TIERS.map((tier) => (
              <div
                key={tier.title}
                className="bg-[#F7F3EE] border border-[#E5DDD3] rounded-[4px] p-6 sm:p-8 flex flex-col justify-between hover:border-[#D6B58B] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="inline-flex px-3 py-1 rounded-[2px] bg-[#FDFCFB] border border-[#D9CFC4] font-inter text-[10px] uppercase tracking-[1.5px] text-[#8E6642] font-medium">
                      {tier.badge}
                    </span>
                    <span className="font-cormorant italic text-[22px] text-[#8E6642]/75">
                      {tier.index}
                    </span>
                  </div>

                  <h3 className="font-cormorant text-[26px] text-[#161210] font-normal mb-3 leading-snug">
                    {tier.title}
                  </h3>
                  <p className="font-inter font-light text-[14px] text-[#161210]/78 leading-[1.78] mb-6">
                    {tier.details}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E5DDD3] space-y-2.5">
                  {tier.included.map((pt) => (
                    <div
                      key={pt}
                      className="flex items-start gap-2.5 font-inter text-[13px] text-[#161210]/85"
                    >
                      <Check className="w-3.5 h-3.5 text-[#182C25] shrink-0 mt-1" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Warm Travertine US Insurance & Appraisal Vault CTA */}
      <section className="w-full bg-[#EFE8DF] py-14 lg:py-18 px-4 sm:px-6 lg:px-8">
        <div className="w-full bg-[#FDFCFB] border border-[#D9CFC4] rounded-[4px] p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-[0_14px_40px_rgba(22,18,16,0.05)]">
          <div className="flex items-start gap-4 sm:gap-5 max-w-3xl">
            <div className="w-12 h-12 rounded-[2px] bg-[#182C25] text-[#D6B58B] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <span className="font-inter text-[10px] uppercase tracking-[2px] text-[#8E6642] font-medium block mb-1">
                US Appraisal &amp; Policy Ready
              </span>
              <h3 className="font-cormorant text-[28px] sm:text-[32px] text-[#161210] leading-tight">
                Ready for US Jewelry Insurance &amp; Appraisals
              </h3>
              <p className="font-inter font-light text-[13px] sm:text-[14px] text-[#161210]/75 leading-relaxed mt-2">
                Keep your physical certificate filed safely—your serialized IGI/GIA dossier paired with our itemized commercial invoice provides the exact specifications needed by Jewelers Mutual®, BriteCo®, or US homeowners scheduled personal-property policies.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center bg-[#182C25] text-[#FDFCFB] hover:bg-[#161210] font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
            >
              Browse Certified Jewelry
            </Link>
            <Link
              href="/custom-order"
              className="inline-flex items-center justify-center border border-[#161210] text-[#161210] hover:bg-[#161210] hover:text-[#FDFCFB] font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
            >
              Start a Custom Design
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
