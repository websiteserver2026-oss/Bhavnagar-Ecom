import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Truck, ShieldCheck, RefreshCw, Sparkles, Lock, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "US Shipping & Lifetime Warranty | Blush & Brilliance",
  description:
    "Complimentary insured FedEx® US shipping across all 50 states, signature-required delivery, 30-day free US returns, and Lifetime Manufacturing Warranty.",
};

export default function ShippingWarrantyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB]">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Header */}
        <section className="w-full bg-[#3A2D27] py-20 text-center px-4">
          <div className="max-w-4xl mx-auto">
            <span className="font-inter text-[11px] uppercase tracking-[2.5px] text-[#CFA886] block mb-3">
              White-Glove US Delivery &amp; Care
            </span>
            <h1 className="font-cormorant italic text-[40px] md:text-[52px] text-white leading-tight font-normal">
              US Shipping &amp; Lifetime Warranty
            </h1>
            <p className="font-inter text-[14px] md:text-[15px] text-[#E8DFD8] tracking-[0.03em] font-light mt-3 max-w-2xl mx-auto">
              Every Blush &amp; Brilliance creation ships insured via FedEx&reg; across all 50 US states and is backed by our Lifetime Manufacturing Warranty.
            </p>
          </div>
        </section>

        {/* Highlights Strip */}
        <section className="bg-[#F5EFEB] border-b border-[#E8DFD8] py-8 px-4">
          <div className="max-w-[1100px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 text-[#CFA886] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-inter text-[12px] font-semibold uppercase tracking-wider text-[#3A2D27]">
                  Free Insured US Shipping
                </h2>
                <p className="font-inter text-[12.5px] text-[#3A2D27]/75 mt-1">
                  All 50 states &amp; Washington, D.C.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-[#CFA886] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-inter text-[12px] font-semibold uppercase tracking-wider text-[#3A2D27]">
                  Signature Required
                </h2>
                <p className="font-inter text-[12.5px] text-[#3A2D27]/75 mt-1">
                  100% insured in transit until signed receipt
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#CFA886] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-inter text-[12px] font-semibold uppercase tracking-wider text-[#3A2D27]">
                  Lifetime Warranty
                </h2>
                <p className="font-inter text-[12.5px] text-[#3A2D27]/75 mt-1">
                  Covers manufacturing &amp; prong integrity
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RefreshCw className="w-5 h-5 text-[#CFA886] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-inter text-[12px] font-semibold uppercase tracking-wider text-[#3A2D27]">
                  Complimentary Resizing
                </h2>
                <p className="font-inter text-[12.5px] text-[#3A2D27]/75 mt-1">
                  Free 1st-year ring resizing within 1 US size
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Shipping Methods */}
        <section className="py-[60px] px-6 sm:px-8 bg-white">
          <div className="max-w-[900px] mx-auto space-y-12">
            <div>
              <h2 className="font-cormorant text-[30px] md:text-[34px] text-[#3A2D27] font-normal text-center">
                Insured FedEx&reg; US Shipping
              </h2>
              <div className="w-[60px] h-[1px] bg-[#CFA886] mx-auto mt-3 mb-8" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-lg p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-inter text-[11px] font-semibold uppercase tracking-[1.5px] text-[#CFA886]">
                      Standard Option
                    </span>
                    <span className="font-inter text-[12px] font-semibold text-[#3A2D27] bg-[#F5EFEB] px-3 py-1 rounded-full">
                      FREE
                    </span>
                  </div>
                  <h3 className="font-cormorant text-[24px] text-[#3A2D27] mb-2">
                    FedEx&reg; Insured Standard
                  </h3>
                  <p className="font-inter text-[14px] text-[#555] font-light leading-relaxed">
                    Estimated delivery in <strong>4&ndash;6 business days</strong> once crafted and IGI/GIA inspected. Full transit insurance and adult signature on delivery included.
                  </p>
                </div>

                <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-lg p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-inter text-[11px] font-semibold uppercase tracking-[1.5px] text-[#CFA886]">
                      Express Option
                    </span>
                    <span className="font-inter text-[12px] font-semibold text-[#3A2D27] bg-[#F5EFEB] px-3 py-1 rounded-full">
                      $25 USD
                    </span>
                  </div>
                  <h3 className="font-cormorant text-[24px] text-[#3A2D27] mb-2">
                    FedEx&reg; Overnight Express Insured
                  </h3>
                  <p className="font-inter text-[14px] text-[#555] font-light leading-relaxed">
                    Priority air delivery in <strong>1&ndash;2 business days</strong> after final quality assurance and certification verification. Ideal for proposal deadlines.
                  </p>
                </div>
              </div>

              <div className="bg-[#F5EFEB] rounded-lg p-6 md:p-8 space-y-3 font-inter text-[14.5px] text-[#555] font-light leading-[1.8]">
                <p>
                  <strong className="text-[#3A2D27] font-medium">Discreet Packaging:</strong> Every shipment arrives in a plain, unmarked outer box with no jewelry branding visible externally, housing your Blush &amp; Brilliance presentation box and original IGI or GIA grading certificate.
                </p>
                <p>
                  <strong className="text-[#3A2D27] font-medium">Signature &amp; Hold at FedEx&reg;:</strong> For your security, an adult signature (21+) is required upon delivery. Need privacy for a surprise proposal? You may redirect delivery to a local staffed FedEx&reg; Ship Center for secure pickup with photo ID.
                </p>
                <p>
                  <strong className="text-[#3A2D27] font-medium">Note on PO Boxes:</strong> Because insured high-value shipments require a physical signature, FedEx&reg; cannot deliver to PO Box or APO/FPO addresses.
                </p>
              </div>
            </div>

            {/* Lifetime Warranty */}
            <div className="border-t border-[#F5EFEB] pt-12">
              <h2 className="font-cormorant text-[30px] md:text-[34px] text-[#3A2D27] font-normal text-center">
                Lifetime Manufacturing Warranty
              </h2>
              <div className="w-[60px] h-[1px] bg-[#CFA886] mx-auto mt-3 mb-8" />

              <p className="font-inter text-[15px] text-[#555] font-light leading-[1.8] text-center max-w-2xl mx-auto mb-8">
                Every solid 14K Gold, 18K Gold, and 950 Platinum piece handcrafted by Blush &amp; Brilliance is backed by a lifetime warranty against manufacturing defects.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="border border-[#E8DFD8] rounded-lg p-6 bg-[#FDFCFB]">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle2 className="w-5 h-5 text-[#CFA886]" />
                    <h3 className="font-cormorant text-[22px] text-[#3A2D27]">What Is Covered</h3>
                  </div>
                  <ul className="space-y-2.5 font-inter text-[14px] text-[#555] font-light leading-relaxed list-disc pl-5">
                    <li>Verified structural or workmanship defects in settings, clasps, and solder joints</li>
                    <li>Complimentary prong tightening, stone security inspection, and ultrasonic cleaning</li>
                    <li>Complimentary re-rhodium plating once per year on 14K/18K White Gold pieces</li>
                    <li>Complimentary 1st-year ring resizing within 1 full US ring size (excluding eternity bands)</li>
                  </ul>
                </div>

                <div className="border border-[#E8DFD8] rounded-lg p-6 bg-[#FDFCFB]">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-[#CFA886]" />
                    <h3 className="font-cormorant text-[22px] text-[#3A2D27]">What Is Excluded</h3>
                  </div>
                  <ul className="space-y-2.5 font-inter text-[14px] text-[#555] font-light leading-relaxed list-disc pl-5">
                    <li>Normal surface scratches, patina, or prong wear from everyday wear over time</li>
                    <li>Loss, theft, mysterious disappearance, or accidental impact/crushing damage</li>
                    <li>Damage caused by harsh chemicals (chlorine, bleach) or abrasive cleaners</li>
                    <li>Pieces altered, resized, or repaired by an unauthorized third-party jeweler</li>
                  </ul>
                </div>
              </div>

              <div className="text-center pt-2 flex flex-wrap justify-center gap-4">
                <Link
                  href="/return-refund-policy"
                  className="px-7 py-3.5 bg-[#3A2D27] text-white font-inter text-[11px] font-medium uppercase tracking-[2px] hover:bg-[#CFA886] hover:text-[#211814] transition-colors"
                >
                  View 30-Day Return Policy
                </Link>
                <Link
                  href="/contact"
                  className="px-7 py-3.5 bg-white border border-[#3A2D27] text-[#3A2D27] font-inter text-[11px] font-medium uppercase tracking-[2px] hover:bg-[#F5EFEB] transition-colors"
                >
                  Request Warranty Service
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
