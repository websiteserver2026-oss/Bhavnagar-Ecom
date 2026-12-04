import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Truck,
  ShieldCheck,
  RefreshCw,
  Lock,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  Package,
} from "lucide-react";

export const metadata = {
  title: "US Shipping & Lifetime Warranty | Blush & Brilliance",
  description:
    "Complimentary insured FedEx US shipping across all 50 states, signature-required delivery, 30-day free US returns, and Lifetime Manufacturing Warranty.",
};

const UNBOXING_HERO_IMG =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/cert-folio-ring.jpg";

const HIGHLIGHT_METRICS = [
  {
    icon: Truck,
    title: "Free Insured Shipping",
    subtitle: "All 50 US states & D.C.",
  },
  {
    icon: Lock,
    title: "Adult Signature",
    subtitle: "100% covered until signed",
  },
  {
    icon: ShieldCheck,
    title: "Lifetime Warranty",
    subtitle: "Structural & setting care",
  },
  {
    icon: RefreshCw,
    title: "1st-Year Resizing",
    subtitle: "Free within 1 US ring size",
  },
];

const CLAIM_STEPS = [
  {
    step: "01",
    title: "Share Your Order Number",
    detail:
      "Message our Concierge Desk with your order number and brief description or photos of your sizing or maintenance request.",
  },
  {
    step: "02",
    title: "Prepaid Insured Return Label",
    detail:
      "We issue a serialized, insured FedEx® shipping label along with packing instructions so your piece travels safely back to our bench.",
  },
  {
    step: "03",
    title: "Atelier Service & Return",
    detail:
      "Our goldsmiths resize, tighten prongs, or refresh white-gold rhodium under 10x inspection and return your piece insured with signature required.",
  },
];

export default function ShippingWarrantyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#3A2D27]">
      <Navbar />

      <main className="flex-grow">
        {/* 1. Split Editorial Delivery & Care Masthead */}
        <section className="w-full bg-[#F5EFEB] border-b border-[#E8DFD8] py-14 md:py-20 px-6 sm:px-10 lg:px-12">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-4">
                White-Glove US Delivery &amp; Care
              </span>
              <h1 className="font-cormorant font-normal text-[40px] sm:text-[52px] lg:text-[58px] text-[#3A2D27] leading-[1.06]">
                Insured US Shipping &amp;
                <span className="block italic text-[#9E7652]">
                  Lifetime Warranty.
                </span>
              </h1>
              <p className="font-inter font-light text-[15px] sm:text-[16px] text-[#3A2D27]/80 leading-[1.8] mt-5 max-w-xl">
                Every Blush &amp; Brilliance piece ships fully insured via FedEx&reg; across all 50 US states and is backed by complimentary 1st-year resizing and Lifetime Manufacturing Warranty protection.
              </p>

              {/* Quick Section Pills */}
              <div className="flex flex-wrap items-center gap-2.5 mt-7">
                <a
                  href="#shipping-tiers"
                  className="px-4 py-2 rounded-full bg-[#3A2D27] text-[#FDFCFB] font-inter text-[11px] uppercase tracking-[1.3px] transition-colors"
                >
                  01 Shipping Tiers
                </a>
                <a
                  href="#discreet-delivery"
                  className="px-4 py-2 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.3px] text-[#3A2D27] transition-colors"
                >
                  02 Proposal Privacy
                </a>
                <a
                  href="#lifetime-warranty"
                  className="px-4 py-2 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.3px] text-[#3A2D27] transition-colors"
                >
                  03 Lifetime Warranty
                </a>
                <a
                  href="#service-steps"
                  className="px-4 py-2 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.3px] text-[#3A2D27] transition-colors"
                >
                  04 Request Service
                </a>
              </div>

              {/* 4 Trust Metrics */}
              <div className="grid grid-cols-2 gap-3.5 mt-8 pt-7 border-t border-[#E8DFD8]">
                {HIGHLIGHT_METRICS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 bg-[#FDFCFB] border border-[#E8DFD8] rounded-[6px] p-3.5"
                    >
                      <Icon className="w-4 h-4 text-[#9E7652] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-inter text-[11px] font-semibold uppercase tracking-[1px] text-[#3A2D27]">
                          {item.title}
                        </p>
                        <p className="font-inter font-light text-[11.5px] text-[#3A2D27]/70 mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-[8px] border border-[#E8DFD8] bg-[#FDFCFB] shadow-[0_16px_44px_rgba(58,45,39,0.08)]">
                <img
                  src={UNBOXING_HERO_IMG}
                  alt="Blush & Brilliance diamond ring, archival IGI folio, and velvet presentation box"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-inter font-light text-[12px] text-[#3A2D27]/65 mt-3 text-center">
                Arrives sealed in an unmarked outer box containing your velvet ring case and official IGI/GIA dossier
              </p>
            </div>
          </div>
        </section>

        {/* 2. FedEx Shipping Speeds & Surprise Proposal Privacy */}
        <section
          id="shipping-tiers"
          className="w-full bg-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12"
        >
          <div className="max-w-[1280px] mx-auto space-y-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2.5">
                  Insured FedEx&reg; US Transit
                </span>
                <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#3A2D27] leading-tight">
                  Shipping Options Across All 50 States
                </h2>
              </div>
              <p className="font-inter font-light text-[13px] text-[#3A2D27]/75 max-w-md">
                Each made-to-order piece undergoes 7–9 days of studio crafting and 10x inspection before carrier dispatch.
              </p>
            </div>

            {/* Two Shipping Tier Cards synced with /checkout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <div className="bg-[#F5EFEB]/75 border border-[#CFA886] rounded-[8px] p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-inter text-[10px] uppercase tracking-[1.8px] text-[#9E7652] font-semibold">
                      Standard US Courier
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#3A2D27] text-[#FDFCFB] font-inter text-[11px] font-semibold tracking-[1px]">
                      FREE
                    </span>
                  </div>
                  <h3 className="font-cormorant text-[28px] text-[#3A2D27] font-normal mb-2.5">
                    FedEx&reg; Insured Standard
                  </h3>
                  <p className="font-inter font-light text-[14px] text-[#3A2D27]/80 leading-[1.8]">
                    Complimentary courier delivery in <strong className="font-medium text-[#3A2D27]">4&ndash;6 business days</strong> once studio crafting and IGI/GIA verification are complete. Includes full parcel insurance and mandatory adult signature.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E8DFD8] flex items-center justify-between font-inter text-[12px] text-[#3A2D27]/70">
                  <span>All 50 US States &amp; Washington, D.C.</span>
                  <span className="font-medium text-[#3A2D27]">$0 USD</span>
                </div>
              </div>

              <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[8px] p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-inter text-[10px] uppercase tracking-[1.8px] text-[#9E7652] font-semibold">
                      Priority Air Courier
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#F5EFEB] border border-[#E8DFD8] text-[#3A2D27] font-inter text-[11px] font-semibold tracking-[1px]">
                      $25 USD
                    </span>
                  </div>
                  <h3 className="font-cormorant text-[28px] text-[#3A2D27] font-normal mb-2.5">
                    FedEx&reg; Overnight Express Insured
                  </h3>
                  <p className="font-inter font-light text-[14px] text-[#3A2D27]/80 leading-[1.8]">
                    Expedited priority air transit arriving in <strong className="font-medium text-[#3A2D27]">1&ndash;2 business days</strong> after final quality release. Ideal for scheduled anniversary dates and surprise proposal timelines.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E8DFD8] flex items-center justify-between font-inter text-[12px] text-[#3A2D27]/70">
                  <span>Full Transit Coverage &amp; Signature</span>
                  <span className="font-medium text-[#3A2D27]">$25 USD</span>
                </div>
              </div>
            </div>

            {/* Surprise Proposal Privacy & Delivery Security Strip */}
            <div
              id="discreet-delivery"
              className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4"
            >
              <div className="bg-[#F5EFEB]/55 border border-[#E8DFD8] rounded-[6px] p-6">
                <Package className="w-5 h-5 text-[#9E7652] mb-3 stroke-[1.5]" />
                <h3 className="font-cormorant text-[22px] text-[#3A2D27] mb-2">
                  Discreet Outer Packaging
                </h3>
                <p className="font-inter font-light text-[13.5px] text-[#3A2D27]/78 leading-relaxed">
                  Parcels ship in a plain, unmarked courier box with zero external jewelry branding—protecting surprise proposals on shared doorsteps.
                </p>
              </div>

              <div className="bg-[#F5EFEB]/55 border border-[#E8DFD8] rounded-[6px] p-6">
                <Lock className="w-5 h-5 text-[#9E7652] mb-3 stroke-[1.5]" />
                <h3 className="font-cormorant text-[22px] text-[#3A2D27] mb-2">
                  Signature &amp; Hold at FedEx&reg;
                </h3>
                <p className="font-inter font-light text-[13.5px] text-[#3A2D27]/78 leading-relaxed">
                  Adult signature (21+) is mandatory upon receipt. Prefer privacy at home? Redirect delivery to a staffed FedEx&reg; Ship Center for photo-ID pickup.
                </p>
              </div>

              <div className="bg-[#F5EFEB]/55 border border-[#E8DFD8] rounded-[6px] p-6">
                <Truck className="w-5 h-5 text-[#9E7652] mb-3 stroke-[1.5]" />
                <h3 className="font-cormorant text-[22px] text-[#3A2D27] mb-2">
                  Street Addresses Only
                </h3>
                <p className="font-inter font-light text-[13.5px] text-[#3A2D27]/78 leading-relaxed">
                  Because insured fine jewelry requires direct handoff signature, FedEx&reg; cannot deliver to PO Box, APO, or FPO addresses.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Velvet Espresso Lifetime Manufacturing Warranty */}
        <section
          id="lifetime-warranty"
          className="w-full bg-[#3A2D27] text-[#FDFCFB] py-20 md:py-24 px-6 sm:px-10 lg:px-12"
        >
          <div className="max-w-[1280px] mx-auto">
            <div className="max-w-2xl mb-12">
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#CFA886] block mb-2.5">
                Structural &amp; Setting Protection
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#FDFCFB] leading-tight">
                Lifetime Manufacturing Warranty
              </h2>
              <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#E8DFD8]/80 leading-[1.8] mt-3">
                Every solid 14K Gold, 18K Gold, and 950 Platinum piece crafted by Blush &amp; Brilliance includes comprehensive manufacturing coverage for life.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-10">
              <div className="bg-[#FDFCFB] text-[#3A2D27] rounded-[8px] p-7 sm:p-9">
                <div className="flex items-center gap-2.5 mb-5">
                  <CheckCircle2 className="w-5 h-5 text-[#9E7652] shrink-0" />
                  <h3 className="font-cormorant text-[26px] text-[#3A2D27] font-normal">
                    What Is Covered
                  </h3>
                </div>
                <ul className="space-y-3 font-inter font-light text-[14px] text-[#3A2D27]/85 leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CFA886] mt-2 shrink-0" />
                    <span>Verified structural or workmanship defects in settings, clasps, hinges, and solder joints</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CFA886] mt-2 shrink-0" />
                    <span>Complimentary prong tightening, stone-seat security check, and studio ultrasonic cleaning</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CFA886] mt-2 shrink-0" />
                    <span>Complimentary annual white-gold rhodium plating refresh on 14K &amp; 18K White Gold items</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CFA886] mt-2 shrink-0" />
                    <span>One complimentary 1st-year ring resize within 1 full US size (excluding full-eternity bands)</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#FDFCFB]/[0.05] border border-[#FDFCFB]/15 rounded-[8px] p-7 sm:p-9">
                <div className="flex items-center gap-2.5 mb-5">
                  <ShieldAlert className="w-5 h-5 text-[#CFA886] shrink-0" />
                  <h3 className="font-cormorant text-[26px] text-[#FDFCFB] font-normal">
                    Standard Exclusions
                  </h3>
                </div>
                <ul className="space-y-3 font-inter font-light text-[14px] text-[#E8DFD8]/85 leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CFA886]/70 mt-2 shrink-0" />
                    <span>Natural everyday wear such as micro-scratches, gold patina, or bent prongs from impact</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CFA886]/70 mt-2 shrink-0" />
                    <span>Loss, theft, mysterious disappearance, or accidental crushing damage</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CFA886]/70 mt-2 shrink-0" />
                    <span>Discoloration or erosion from harsh chemicals (chlorine pools, bleach, abrasive cleansers)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CFA886]/70 mt-2 shrink-0" />
                    <span>Pieces modified, resized, or repaired by an unauthorized third-party jeweler</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* US Jewelry Insurance Guidance Note */}
            <div className="bg-[#FDFCFB]/[0.06] border border-[#CFA886]/35 rounded-[6px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="font-inter font-light text-[13px] text-[#E8DFD8]/85 leading-relaxed">
                <strong className="font-medium text-[#CFA886]">For Loss, Theft &amp; Accidental Damage:</strong> We recommend insuring engagement rings and high-value pieces through specialist US insurers (such as Jewelers Mutual&reg;) or a scheduled homeowners policy rider using your included IGI/GIA dossier.
              </p>
              <Link
                href="/certificate"
                className="shrink-0 inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.5px] text-[#CFA886] hover:text-[#FDFCFB] transition-colors"
              >
                View Certificate Info
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. 3-Step Service, Resizing & Return Process */}
        <section
          id="service-steps"
          className="w-full bg-[#F5EFEB] py-20 md:py-24 px-6 sm:px-10 lg:px-12"
        >
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2.5">
                How Claims &amp; Resizing Work
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[42px] text-[#3A2D27] leading-tight">
                Request Warranty Care in 3 Steps
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-12">
              {CLAIM_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[8px] p-7 sm:p-8"
                >
                  <span className="font-cormorant italic text-[28px] text-[#CFA886] leading-none block mb-3">
                    {s.step}
                  </span>
                  <h3 className="font-cormorant text-[23px] text-[#3A2D27] font-normal mb-2.5">
                    {s.title}
                  </h3>
                  <p className="font-inter font-light text-[14px] text-[#3A2D27]/78 leading-relaxed">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Request Warranty or Resize Service
              </Link>
              <Link
                href="/return-refund-policy"
                className="inline-flex items-center justify-center border border-[#3A2D27] text-[#3A2D27] hover:bg-[#3A2D27] hover:text-[#FDFCFB] font-inter font-medium text-[12px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                View 30-Day Return Policy
              </Link>
              <Link
                href="/track-order"
                className="inline-flex items-center gap-1.5 font-inter font-medium text-[12px] uppercase tracking-[1.5px] text-[#3A2D27] hover:text-[#9E7652] px-3 py-2 transition-colors"
              >
                Track an Existing Order
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
