import Link from "next/link";
import { Check, Gem, Leaf, Award, DollarSign, ArrowRight } from "lucide-react";

const SUPABASE_IMG_BASE =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images";

const COMPARISON_ROWS = [
  {
    feature: "Physical & Optical Brilliance",
    lab: "100% Pure Carbon Diamond (10/10 Mohs)",
    mined: "100% Pure Carbon Diamond",
  },
  {
    feature: "Carat Size & Budget Value",
    lab: "Up to 40–50% Larger Carat Within Budget",
    mined: "Steep Mined Supply-Chain Markups",
  },
  {
    feature: "Provenance & Sustainability",
    lab: "Conflict-Free, Zero Earth Excavation",
    mined: "Complex Extraction Footprint",
  },
  {
    feature: "Independent Certification",
    lab: "Laser-Inscribed IGI & GIA Reports",
    mined: "GIA / IGI Grading Reports",
  },
];

export default function WhyLabGrown() {
  return (
    <section className="w-full bg-[#182C25] text-[#FDFCFB] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-y border-[#C9A47B]/30 select-none">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Editorial Narrative & Proof Cards */}
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#D6B48F]">
            <span className="w-5 h-[1px] bg-[#D6B48F]" aria-hidden="true" />
            The Smart Luxury Standard
          </span>

          <h2 className="font-cormorant font-normal text-[38px] sm:text-[46px] text-[#FDFCFB] leading-[1.08] tracking-tight">
            Identical Brilliance.
            <span className="block italic text-[#D6B48F]">Ethically Elevated.</span>
          </h2>

          <p className="font-inter font-light text-[14.5px] sm:text-[15.5px] text-[#D8D0C8] leading-[1.78]">
            Grown above ground using advanced CVD and HPHT crystal synthesis, our diamonds share the exact atomic structure, fire, and hardness of earth-mined stones — paired with transparent provenance.
          </p>

          <div className="grid grid-cols-2 gap-3.5 pt-2">
            <div className="bg-[#11211B] border border-[#C9A47B]/30 p-4">
              <Gem className="w-4 h-4 text-[#D6B48F] mb-2 stroke-[1.5]" />
              <div className="font-cormorant text-[24px] font-normal text-[#FDFCFB]">DEF / VS+</div>
              <div className="font-inter text-[11px] text-[#CFC7BE]">Top color &amp; clarity tier</div>
            </div>
            <div className="bg-[#11211B] border border-[#C9A47B]/30 p-4">
              <DollarSign className="w-4 h-4 text-[#D6B48F] mb-2 stroke-[1.5]" />
              <div className="font-cormorant text-[24px] font-normal text-[#FDFCFB]">Up to 50%</div>
              <div className="font-inter text-[11px] text-[#CFC7BE]">More carat value vs. mined</div>
            </div>
            <div className="bg-[#11211B] border border-[#C9A47B]/30 p-4">
              <Leaf className="w-4 h-4 text-[#D6B48F] mb-2 stroke-[1.5]" />
              <div className="font-cormorant text-[24px] font-normal text-[#FDFCFB]">100% Ethical</div>
              <div className="font-inter text-[11px] text-[#CFC7BE]">Recycled 14K/18K gold</div>
            </div>
            <div className="bg-[#11211B] border border-[#C9A47B]/30 p-4">
              <Award className="w-4 h-4 text-[#D6B48F] mb-2 stroke-[1.5]" />
              <div className="font-cormorant text-[24px] font-normal text-[#FDFCFB]">IGI &amp; GIA</div>
              <div className="font-inter text-[11px] text-[#CFC7BE]">Laser-inscribed reports</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-3">
            <Link
              href="/why-lab-grown"
              className="inline-flex items-center gap-2 bg-[#D6B48F] text-[#161210] font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-7 py-4 transition-colors duration-300 hover:bg-[#FDFCFB]"
            >
              Why Lab-Grown <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/certificate"
              className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.6px] text-[#FDFCFB] hover:text-[#D6B48F] border-b border-white/30 pb-1 transition-colors"
            >
              Verify Certification
            </Link>
          </div>
        </div>

        {/* Right Macro Photography + Ivory Comparison Card */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-7 aspect-[16/10] overflow-hidden border border-[#C9A47B]/35">
              <img
                src={`${SUPABASE_IMG_BASE}/editorial/why-diamond-macro.jpg`}
                alt="Macro view of lab-grown diamond facets and fire"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="col-span-5 aspect-[16/10] overflow-hidden border border-[#C9A47B]/35">
              <img
                src={`${SUPABASE_IMG_BASE}/editorial/cert-girdle-loupe.jpg`}
                alt="Gemological loupe inspecting IGI laser girdle inscription"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="bg-[#FDFCFB] text-[#161210] border border-[#C9A47B]/40 shadow-[0_20px_50px_rgba(0,0,0,0.28)] overflow-hidden">
            <div className="grid grid-cols-12 bg-[#161210] text-[#FDFCFB] px-6 py-4 text-[10.5px] font-inter font-semibold uppercase tracking-[1.6px]">
              <div className="col-span-4">Standard</div>
              <div className="col-span-4 text-[#D6B48F]">Blush &amp; Brilliance</div>
              <div className="col-span-4 text-[#B8ADA3]">Mined Diamond</div>
            </div>

            <div className="divide-y divide-[#EFE8DF]">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-12 gap-3 px-6 py-5 items-center text-[12.5px] sm:text-[13px] font-inter"
                >
                  <div className="col-span-12 sm:col-span-4 font-semibold text-[#161210]">
                    {row.feature}
                  </div>
                  <div className="col-span-6 sm:col-span-4 flex items-start gap-2 text-[#182C25]">
                    <Check className="w-4 h-4 text-[#182C25] shrink-0 mt-0.5 stroke-[2.2]" />
                    <span className="font-medium leading-snug">{row.lab}</span>
                  </div>
                  <div className="col-span-6 sm:col-span-4 text-[#6E6059] font-light leading-snug">
                    {row.mined}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
