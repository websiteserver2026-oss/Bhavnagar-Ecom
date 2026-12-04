import Link from "next/link";
import { HandHeart, Gem, Gift, ShieldCheck } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: HandHeart,
    title: "Recycled 14K, 18K & Platinum",
    subtitle: "Handcrafted solid precious metals",
    href: "/our-craft",
  },
  {
    icon: Gem,
    title: "IGI & GIA Certified Diamonds",
    subtitle: "Laser-inscribed & conflict-free",
    href: "/certificate",
  },
  {
    icon: Gift,
    title: "Private Archive Privileges",
    subtitle: "Complimentary velvet box & curated savings",
    href: "/offers",
  },
  {
    icon: ShieldCheck,
    title: "Free US Shipping & 30-Day Returns",
    subtitle: "Insured FedEx® delivery & lifetime warranty",
    href: "/shipping-warranty",
  },
];

export default function TrustBar() {
  return (
    <section className="w-full bg-[#182C25] border-y border-[#C9A47B]/35 py-6 md:py-7 px-4 sm:px-6 lg:px-8 select-none">
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
        {TRUST_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className="group flex items-center gap-3.5 justify-start sm:justify-center lg:justify-start transition-opacity hover:opacity-95"
            >
              <div className="w-10 h-10 rounded-full bg-[#10201A] border border-[#C9A47B]/45 group-hover:border-[#D6B48F] flex items-center justify-center shrink-0 transition-colors">
                <Icon className="w-[18px] h-[18px] text-[#D6B48F] stroke-[1.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-inter font-medium text-[12px] tracking-[0.45px] text-[#FDFCFB] group-hover:text-[#D6B48F] leading-snug transition-colors">
                  {item.title}
                </span>
                <span className="font-inter font-light text-[11px] text-[#D8D0C8] leading-snug mt-0.5">
                  {item.subtitle}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
