import { HandHeart, Gem, Gift, RotateCcw } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: HandHeart,
    title: "Handcrafted 14K & Platinum",
    subtitle: "Made to order in recycled precious metals",
  },
  {
    icon: Gem,
    title: "IGI & GIA Certified",
    subtitle: "Ethically grown, conflict-free diamonds",
  },
  {
    icon: Gift,
    title: "Signature Gift Packaging",
    subtitle: "Complimentary velvet box & personalized note",
  },
  {
    icon: RotateCcw,
    title: "Free US Shipping & 30-Day Returns",
    subtitle: "Insured FedEx® delivery & lifetime warranty",
  },
];

export default function TrustBar() {
  return (
    <section className="w-full bg-[#E8DFD8] border-y border-[#3A2D27]/10 py-6 md:py-7 px-4 sm:px-8 lg:px-12 select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {TRUST_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex items-center gap-3.5 justify-start sm:justify-center lg:justify-start">
              <div className="w-10 h-10 rounded-full bg-[#FDFCFB] border border-[#3A2D27]/10 flex items-center justify-center shrink-0 shadow-xs">
                <Icon className="w-[18px] h-[18px] text-[#3A2D27] stroke-[1.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-inter font-semibold text-[12px] tracking-[0.4px] text-[#3A2D27] leading-snug">
                  {item.title}
                </span>
                <span className="font-inter font-light text-[11px] text-[#3A2D27]/75 leading-snug mt-0.5">
                  {item.subtitle}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
