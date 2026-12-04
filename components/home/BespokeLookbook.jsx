import Link from "next/link";
import { ArrowRight, Compass, Gem, Calendar } from "lucide-react";

const SUPABASE_IMG_BASE =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images";

const BESPOKE_PATHWAYS = [
  {
    number: "01",
    icon: Compass,
    title: "Design Your Own Ring",
    description:
      "Pair your ideal diamond cut, carat weight, and 14K, 18K, or Platinum mounting with our bespoke studio team.",
    href: "/custom-order",
    cta: "Start Bespoke Inquiry",
  },
  {
    number: "02",
    icon: Gem,
    title: "Matched Bridal Silhouettes",
    description:
      "Flush-fitting cathedral solitaires and micro-pavé bands crafted together for effortless daily alignment.",
    href: "/shop?category=sets",
    cta: "Explore Bridal Sets",
  },
  {
    number: "03",
    icon: Calendar,
    title: "Private Virtual Concierge",
    description:
      "Receive guided IGI/GIA stone recommendations, carat proportions, and US ring sizing advice one-on-one.",
    href: "/contact",
    cta: "Connect with Concierge",
  },
];

export default function BespokeLookbook() {
  return (
    <section className="w-full bg-[#161210] text-[#FDFCFB] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-y border-[#C9A47B]/20 select-none overflow-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Editorial Narrative & Pathways */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 bg-[#182C25] border border-[#C9A47B]/40 px-3.5 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D6B48F]" aria-hidden="true" />
            <span className="font-inter text-[10px] uppercase tracking-[0.22em] text-[#E5C9A8] font-medium">
              Bespoke Atelier &amp; Private Styling
            </span>
          </div>

          <h2 className="font-cormorant text-[40px] sm:text-[50px] lg:text-[56px] leading-[1.04] font-normal text-[#FDFCFB] tracking-tight">
            Crafted for Milestones.
            <span className="block italic text-[#D6B48F] mt-1">
              Tailored to Your Vision.
            </span>
          </h2>

          <p className="font-inter font-light text-[14.5px] sm:text-[15.5px] leading-[1.75] text-[#D8CFC6] max-w-xl mt-5">
            From custom engagement rings built around an IGI-certified center stone to matched bridal stacks, every Blush &amp; Brilliance piece is finished to order in recycled solid gold and 950 platinum.
          </p>

          {/* 3 Architectural Pathways */}
          <div className="mt-9 border-t border-white/10 divide-y divide-white/10">
            {BESPOKE_PATHWAYS.map((pathway) => {
              const Icon = pathway.icon;
              return (
                <Link
                  key={pathway.number}
                  href={pathway.href}
                  className="group py-5 flex items-start justify-between gap-5 transition-colors hover:bg-white/[0.02] px-2 -mx-2"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-cormorant text-[22px] text-[#D6B48F] leading-none pt-0.5">
                      {pathway.number}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#D6B48F] stroke-[1.5]" />
                        <h3 className="font-cormorant text-[23px] font-normal text-[#FDFCFB] group-hover:text-[#D6B48F] transition-colors">
                          {pathway.title}
                        </h3>
                      </div>
                      <p className="font-inter font-light text-[13px] text-[#B8ADA3] leading-[1.6] mt-1 max-w-md">
                        {pathway.description}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-inter text-[10.5px] uppercase tracking-[1.6px] text-[#D6B48F] shrink-0 pt-1.5 group-hover:translate-x-1 transition-transform">
                    {pathway.cta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right Editorial Layered Lookbook Composition */}
        <div className="lg:col-span-6 relative">
          <div className="relative lg:pl-8">
            <div className="aspect-[4/5] w-full overflow-hidden border border-[#C9A47B]/30 bg-[#1F1A17]">
              <img
                src={`${SUPABASE_IMG_BASE}/editorial/about-us-editorial-wear.jpg`}
                alt="Editorial model wearing Blush & Brilliance lab-grown diamond jewelry"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161210]/70 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Secondary Inset Atelier Craft Frame */}
            <div className="hidden sm:block sm:w-[48%] lg:w-[46%] mt-5 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-0 bg-[#182C25] border border-[#C9A47B]/45 p-2 shadow-[0_24px_48px_rgba(0,0,0,0.45)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={`${SUPABASE_IMG_BASE}/editorial/craft-finished-artistry.jpg`}
                  alt="Mirror-polished solid gold diamond setting crafted by Blush & Brilliance"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="px-2 pt-2.5 pb-1 flex items-center justify-between">
                <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-[#E5C9A8]">
                  Hand-Set Architecture
                </span>
                <Link
                  href="/our-craft"
                  className="font-inter text-[10px] uppercase tracking-[1.4px] text-[#FDFCFB] hover:text-[#D6B48F] underline underline-offset-4"
                >
                  Studio Craft
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
