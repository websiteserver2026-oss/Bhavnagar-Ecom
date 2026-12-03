import Link from "next/link";
import { Check, Sparkles, Leaf, Award, DollarSign } from "lucide-react";

const COMPARISON_ROWS = [
  {
    feature: "Physical & Optical Brilliance",
    lab: "100% Real Carbon Diamond (10/10 Mohs Hardness)",
    mined: "100% Real Carbon Diamond",
  },
  {
    feature: "Carat Size & Budget Value",
    lab: "Up to 40–50% Larger Carat for Your Budget",
    mined: "Significant Mined Supply-Chain Markup",
  },
  {
    feature: "Origin & Sustainability",
    lab: "100% Conflict-Free, Zero Earth Excavation",
    mined: "Environmental Disturbance & Complex Sourcing",
  },
  {
    feature: "Independent Certification",
    lab: "Laser-Inscribed IGI & GIA Grading Reports",
    mined: "GIA / IGI Grading Reports",
  },
];

export default function WhyLabGrown() {
  return (
    <section className="w-full bg-[#F5EFEB] py-20 md:py-24 px-6 sm:px-8 lg:px-12 border-t border-[#E8DFD8] select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Pitch */}
        <div className="lg:col-span-5 space-y-6">
          <span className="font-inter font-medium text-[11px] tracking-[2.5px] uppercase text-[#CFA886] block">
            The Smart Luxury Choice
          </span>
          <h2 className="font-cormorant font-normal text-[34px] sm:text-[42px] text-[#3A2D27] leading-[1.12] tracking-wide">
            Identical Brilliance.
            <span className="block italic text-[#CFA886]">Ethically Elevated.</span>
          </h2>
          <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#3A2D27]/80 leading-[1.8]">
            Lab-grown diamonds are atomically, optically, and chemically identical to mined diamonds — offering extraordinary clarity and up to twice the carat sparkle without compromise.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-md p-4">
              <Sparkles className="w-4 h-4 text-[#CFA886] mb-2 stroke-[1.5]" />
              <div className="font-cormorant text-[22px] font-semibold text-[#3A2D27]">DEF / VS+</div>
              <div className="font-inter text-[11px] text-[#3A2D27]/70">Top-tier diamond color &amp; clarity</div>
            </div>
            <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-md p-4">
              <DollarSign className="w-4 h-4 text-[#CFA886] mb-2 stroke-[1.5]" />
              <div className="font-cormorant text-[22px] font-semibold text-[#3A2D27]">Up to 50%</div>
              <div className="font-inter text-[11px] text-[#3A2D27]/70">More value than mined stones</div>
            </div>
            <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-md p-4">
              <Leaf className="w-4 h-4 text-[#CFA886] mb-2 stroke-[1.5]" />
              <div className="font-cormorant text-[22px] font-semibold text-[#3A2D27]">100% Ethical</div>
              <div className="font-inter text-[11px] text-[#3A2D27]/70">Recycled 14K gold &amp; zero mining</div>
            </div>
            <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-md p-4">
              <Award className="w-4 h-4 text-[#CFA886] mb-2 stroke-[1.5]" />
              <div className="font-cormorant text-[22px] font-semibold text-[#3A2D27]">IGI &amp; GIA</div>
              <div className="font-inter text-[11px] text-[#3A2D27]/70">Certified &amp; laser-inscribed</div>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/why-lab-grown"
              className="inline-block bg-[#3A2D27] text-[#FDFCFB] font-inter font-medium text-[11px] uppercase tracking-[2px] px-7 py-4 transition-all duration-300 hover:bg-[#CFA886] hover:text-[#211814]"
            >
              LEARN ABOUT OUR DIAMONDS &rarr;
            </Link>
          </div>
        </div>

        {/* Right Side-by-Side Comparison Card */}
        <div className="lg:col-span-7 bg-[#FDFCFB] border border-[#E8DFD8] rounded-lg shadow-[0_12px_36px_rgba(58,45,39,0.06)] overflow-hidden">
          <div className="grid grid-cols-12 bg-[#3A2D27] text-[#FDFCFB] px-6 py-4 text-[11px] font-inter font-semibold uppercase tracking-[1.5px]">
            <div className="col-span-4">Comparison</div>
            <div className="col-span-4 text-[#CFA886]">Blush &amp; Brilliance</div>
            <div className="col-span-4 text-[#E8DFD8]/75">Mined Diamond</div>
          </div>

          <div className="divide-y divide-[#E8DFD8]">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.feature} className="grid grid-cols-12 gap-3 px-6 py-5 items-center text-[12px] sm:text-[13px] font-inter">
                <div className="col-span-12 sm:col-span-4 font-semibold text-[#3A2D27]">
                  {row.feature}
                </div>
                <div className="col-span-6 sm:col-span-4 flex items-start gap-2 text-[#3A2D27]">
                  <Check className="w-4 h-4 text-[#CFA886] shrink-0 mt-0.5 stroke-[2]" />
                  <span className="font-medium leading-snug">{row.lab}</span>
                </div>
                <div className="col-span-6 sm:col-span-4 text-[#3A2D27]/60 font-light leading-snug">
                  {row.mined}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
