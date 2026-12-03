import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export const metadata = {
  title: "About Us | Blush & Brilliance",
  description:
    "Discover how Blush & Brilliance brings IGI-certified lab-grown diamonds and solid 14K gold craftsmanship direct from master cutters to US collectors.",
};

const LOOKBOOK_HERO_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/about-us-editorial-wear.jpg";

const ATELIER_BENCH_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/about-atelier-story.jpg";

const PROOF_STRIP = [
  { figure: "100%", label: "IGI & GIA Graded Diamonds" },
  { figure: "DEF–F / VS+", label: "Top-Tier Cut & Color Spec" },
  { figure: "14K & 18K", label: "Recycled Solid Gold & Platinum" },
  { figure: "Insured FedEx®", label: "US Delivery & 30-Day Returns" },
];

const STANDARDS = [
  {
    num: "01",
    title: "Atomically Real Diamonds",
    description:
      "Grown above ground with identical optical fire, brilliance, and 10/10 Mohs hardness to mined stones—complete with an independent laser-inscribed IGI or GIA grading report.",
  },
  {
    num: "02",
    title: "Solid Precious Metals Only",
    description:
      "We never plate brass or cut corners with hollow castings. Every band, post, and clasp is hallmarked solid recycled 14K Gold, 18K Gold, or Platinum.",
  },
  {
    num: "03",
    title: "Inspected at 10x Magnification",
    description:
      "From shared-prong tension on tennis bracelets to hidden halo galleries on solitaires, every piece is hand-finished and checked under microscope loupes before leaving the bench.",
  },
  {
    num: "04",
    title: "Direct US Collector Concierge",
    description:
      "Skip intimidating showroom markups. Receive personalized sizing guidance, custom CAD previews, insured FedEx signature shipping across all 50 states, and 30-day complimentary returns.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB]">
      <Navbar />

      <main className="flex-grow">
        {/* 1. Asymmetric US Editorial Masthead (Light Ivory Split) */}
        <section className="w-full bg-[#FDFCFB] pt-10 pb-16 md:py-20 px-6 sm:px-10 lg:px-12">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="inline-flex items-center gap-3 mb-5">
                <span className="w-8 h-[1px] bg-[#CFA886]" />
                <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652]">
                  Blush &amp; Brilliance &bull; Fine Jewelry House
                </span>
              </div>

              <h1 className="font-cormorant font-normal text-[42px] sm:text-[56px] lg:text-[64px] text-[#3A2D27] leading-[1.06] tracking-tight">
                Fine Diamonds,
                <span className="block italic text-[#9E7652]">
                  Reimagined for Today.
                </span>
              </h1>

              <p className="font-inter font-light text-[15px] sm:text-[16px] text-[#3A2D27]/80 leading-[1.85] mt-6 max-w-xl">
                We craft IGI-certified lab-grown diamond engagement rings and everyday fine jewelry in solid 14K &amp; 18K gold — connecting collectors across the United States directly with master diamond cutters, minus the traditional luxury markup.
              </p>

              <div className="flex flex-wrap items-center gap-5 mt-8">
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[12px] tracking-[1.8px] uppercase px-7 py-4 rounded-[2px] transition-colors"
                >
                  Explore Fine Jewelry
                </Link>
                <a
                  href="#direct-origin"
                  className="inline-flex items-center gap-2 font-inter font-medium text-[12px] tracking-[1.5px] uppercase text-[#3A2D27] hover:text-[#9E7652] transition-colors py-2 border-b border-[#3A2D27]/30 hover:border-[#CFA886]"
                >
                  How We Craft &amp; Price
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Lookbook Editorial Photography */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative aspect-[3/4] max-h-[600px] w-full overflow-hidden rounded-[6px] border border-[#E8DFD8] bg-[#F5EFEB]">
                <img
                  src={LOOKBOOK_HERO_URL}
                  alt="Editorial lookbook featuring oval lab-grown diamond solitaire ring, eternity band, and 14K gold tennis bracelet"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-[#FDFCFB]/92 backdrop-blur-sm border border-[#E8DFD8] px-4 py-2.5 rounded-[4px]">
                  <p className="font-inter text-[10px] tracking-[1.8px] uppercase text-[#9E7652] font-medium">
                    Modern Collector Edit
                  </p>
                  <p className="font-cormorant italic text-[16px] text-[#3A2D27] mt-0.5">
                    14K Champagne Gold &bull; IGI Lab-Grown Diamonds
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Architectural Specs Strip */}
        <section className="w-full bg-[#F5EFEB] border-y border-[#E8DFD8]">
          <div className="max-w-[1280px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E8DFD8]">
            {PROOF_STRIP.map((item) => (
              <div key={item.figure} className="px-6 py-7 sm:px-8 text-left">
                <p className="font-cormorant text-[28px] sm:text-[32px] font-normal text-[#3A2D27] leading-none">
                  {item.figure}
                </p>
                <p className="font-inter font-light text-[12px] tracking-[0.4px] text-[#3A2D27]/70 mt-2">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Rich Espresso Origin & Pricing Transparency Spread */}
        <section
          id="direct-origin"
          className="w-full bg-[#3A2D27] text-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12"
        >
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Atelier Craft Photography */}
            <div className="lg:col-span-5">
              <div className="aspect-square overflow-hidden rounded-[6px] border border-[#CFA886]/25">
                <img
                  src={ATELIER_BENCH_URL}
                  alt="Master jeweler atelier bench featuring oval solitaire ring, loose diamonds, and brass loupe"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Heritage + Direct US Pricing Story */}
            <div className="lg:col-span-7">
              <span className="font-inter font-medium text-[11px] tracking-[2.5px] uppercase text-[#CFA886] block mb-4">
                Origin &amp; Transparency
              </span>
              <h2 className="font-cormorant font-normal text-[34px] sm:text-[44px] text-[#FDFCFB] leading-[1.12]">
                Cut at the Source.
                <span className="block italic text-[#CFA886]">
                  Delivered Direct Across the US.
                </span>
              </h2>

              <div className="space-y-4 font-inter font-light text-[15px] text-[#E8DFD8]/85 leading-[1.85] mt-6">
                <p>
                  Most fine jewelry changes hands four or five times before it ever sits under glass on a retail floor—passing through rough brokers, diamond wholesalers, importers, and flagship mall leases. By the time a ring reaches a display case, most of the price pays for overhead rather than the stone.
                </p>
                <p>
                  Our bench sits at the heart of the global diamond-cutting craft in Surat, where roughly 9 out of 10 of the world&apos;s fine diamonds are cut and polished. By casting our 14K gold settings to order in-house and shipping insured straight to collectors nationwide, you receive exceptional clarity, larger carat presence, and true heirloom construction at transparent studio pricing.
                </p>
              </div>

              {/* Clean Markup Comparison Ledger */}
              <div className="mt-9 pt-8 border-t border-[#FDFCFB]/15 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-[#FDFCFB]/[0.04] border border-[#FDFCFB]/10 rounded-[6px] p-5">
                  <p className="font-inter text-[10px] tracking-[2px] uppercase text-[#E8DFD8]/60 mb-2">
                    Traditional Showroom Chain
                  </p>
                  <p className="font-cormorant text-[22px] text-[#E8DFD8]/80 mb-2">
                    4–5 Middlemen Markups
                  </p>
                  <p className="font-inter font-light text-[12px] text-[#E8DFD8]/60 leading-relaxed">
                    Brokers, distributor fees, showroom leases, and tiered retail margins drive up the price without improving diamond quality.
                  </p>
                </div>

                <div className="bg-[#CFA886]/12 border border-[#CFA886]/45 rounded-[6px] p-5">
                  <p className="font-inter text-[10px] tracking-[2px] uppercase text-[#CFA886] mb-2">
                    Blush &amp; Brilliance Direct
                  </p>
                  <p className="font-cormorant text-[22px] text-[#FDFCFB] mb-2">
                    Atelier-to-Collector Model
                  </p>
                  <p className="font-inter font-light text-[12px] text-[#E8DFD8]/85 leading-relaxed">
                    IGI-certified DEF/VS+ lab diamonds set directly at our master bench and delivered insured via FedEx to your US doorstep.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Sticky Editorial Intro + 2x2 Architectural Standards Grid */}
        <section className="w-full bg-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#CFA886] block mb-3">
                Craftsmanship Benchmarks
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[42px] text-[#3A2D27] leading-[1.12]">
                The Details Collectors Notice First.
              </h2>
              <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#3A2D27]/75 leading-[1.8] mt-5">
                Every setting balances everyday wearability with high-jewelry precision—built to stack cleanly, hold light cleanly, and stay luminous decade after decade.
              </p>

              <div className="mt-7 pt-6 border-t border-[#E8DFD8] space-y-2.5">
                <div className="flex items-center gap-2.5 font-inter text-[13px] text-[#3A2D27]/85">
                  <Check className="w-4 h-4 text-[#9E7652] shrink-0" />
                  <span>Independent IGI &amp; GIA Laser Inscription</span>
                </div>
                <div className="flex items-center gap-2.5 font-inter text-[13px] text-[#3A2D27]/85">
                  <Check className="w-4 h-4 text-[#9E7652] shrink-0" />
                  <span>Complimentary US Signature FedEx Shipping</span>
                </div>
                <div className="flex items-center gap-2.5 font-inter text-[13px] text-[#3A2D27]/85">
                  <Check className="w-4 h-4 text-[#9E7652] shrink-0" />
                  <span>Hassle-Free 30-Day US Returns</span>
                </div>
              </div>

              <Link
                href="/certificate"
                className="inline-flex items-center gap-2 font-inter font-medium text-[11px] uppercase tracking-[1.6px] text-[#3A2D27] hover:text-[#9E7652] mt-7 border-b border-[#3A2D27]/30 hover:border-[#CFA886] pb-1 transition-colors"
              >
                Read Certification Standards
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#E8DFD8]">
              {STANDARDS.map((item) => (
                <div
                  key={item.num}
                  className="p-8 sm:p-10 border-r border-b border-[#E8DFD8] bg-[#FDFCFB] hover:bg-[#F5EFEB]/55 transition-colors"
                >
                  <span className="font-cormorant italic text-[28px] text-[#CFA886] leading-none block mb-4">
                    {item.num}
                  </span>
                  <h3 className="font-cormorant text-[24px] text-[#3A2D27] font-normal mb-3">
                    {item.title}
                  </h3>
                  <p className="font-inter font-light text-[14px] text-[#3A2D27]/75 leading-[1.8]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Warm Cream Split Closing Invitation (Distinct from Dark Footer Below) */}
        <section className="w-full bg-[#F5EFEB] border-t border-[#E8DFD8] py-16 md:py-20 px-6 sm:px-10 lg:px-12">
          <div className="max-w-[1280px] mx-auto bg-[#FDFCFB] border border-[#E8DFD8] rounded-[8px] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-3">
                Ready When You Are
              </span>
              <h2 className="font-cormorant font-normal text-[32px] sm:text-[40px] text-[#3A2D27] leading-[1.15]">
                Designed to Be Worn Every Day—Not Locked in a Safe.
              </h2>
              <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#3A2D27]/75 leading-[1.8] mt-4 max-w-xl">
                Browse ready-to-craft solitaires, diamond studs, and tennis bracelets, or send our concierge a sketch to bring an original ring to life.
              </p>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-12 bg-[#3A2D27]/[0.03] border-t lg:border-t-0 lg:border-l border-[#E8DFD8] flex flex-col justify-center gap-3.5">
              <Link
                href="/shop"
                className="w-full inline-flex items-center justify-center bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[12px] tracking-[1.8px] uppercase px-7 py-4 rounded-[2px] transition-colors"
              >
                Shop All Fine Jewelry
              </Link>
              <Link
                href="/custom-order"
                className="w-full inline-flex items-center justify-center border border-[#3A2D27] text-[#3A2D27] hover:bg-[#3A2D27] hover:text-[#FDFCFB] font-inter font-medium text-[12px] tracking-[1.8px] uppercase px-7 py-4 rounded-[2px] transition-colors"
              >
                Start a Custom Design
              </Link>
              <Link
                href="/contact"
                className="text-center font-inter text-[12px] text-[#3A2D27]/70 hover:text-[#9E7652] pt-2 transition-colors"
              >
                Questions on carat, cut, or sizing? Speak with our Concierge &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
