import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "30-Day Returns & Refund Policy | Blush & Brilliance",
  description: "Enjoy 30-day hassle-free US returns with prepaid insured FedEx® shipping labels, full USD refunds, and clear cancellation terms.",
};

export default function ReturnRefundPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB]">
      <Navbar />

      <main className="flex-grow">
        {/* Page Header */}
        <section className="w-full bg-[#3A2D27] py-20 text-center px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-cormorant italic text-[40px] md:text-[52px] text-white leading-tight font-normal">
              Return & Refund Policy
            </h1>
            <p className="font-inter text-[14px] md:text-[15px] text-[#CFA886] tracking-[0.05em] font-light mt-3">
              We want you to be completely satisfied with your purchase.
            </p>
          </div>
        </section>

        {/* Policy Content */}
        <section className="py-[60px] px-6 sm:px-8 lg:px-12 bg-white">
          <div className="max-w-[860px] mx-auto space-y-10">

            {/* Return Window & Conditions */}
            <div>
              <h2 className="font-cormorant text-[28px] md:text-[32px] text-[#3A2D27] font-normal mb-4">
                30-Day Free US Return Window
              </h2>
              <p className="font-inter text-[15px] text-[#555] leading-[1.8] font-light mb-4">
                We offer a 30-calendar-day hassle-free return and exchange window from the date your FedEx&reg; shipment is delivered. To be eligible for a return, the following conditions must be met:
              </p>
              <ul className="space-y-3 font-inter text-[15px] text-[#555] font-light list-disc pl-5 leading-[1.8]">
                <li>The item must be completely unworn, unused, undamaged, and unaltered.</li>
                <li>The original invoice, IGI or GIA diamond grading certificate, and all original security tags must be intact.</li>
                <li>All original presentation boxes and any promotional gifts included must be returned with the item.</li>
              </ul>
            </div>

            {/* How to Return */}
            <div className="border-t border-[#F5EFEB] pt-8">
              <h2 className="font-cormorant text-[28px] md:text-[32px] text-[#3A2D27] font-normal mb-4">
                Prepaid Insured FedEx&reg; Return Process
              </h2>
              <p className="font-inter text-[15px] text-[#555] leading-[1.8] font-light mb-4">
                All returns must be authorized through our Customer Care team so we can issue a Return Merchandise Authorization (RMA). Please do not independently ship items back without authorization, as unverified packages are not covered by our transit insurance.
              </p>
              <p className="font-inter text-[15px] text-[#555] leading-[1.8] font-light">
                For authorized US returns, we email a complimentary, pre-insured FedEx&reg; 2-Day return label with drop-off or scheduled pickup instructions.
              </p>
            </div>

            {/* Non-eligible Items */}
            <div className="border-t border-[#F5EFEB] pt-8">
              <h2 className="font-cormorant text-[28px] md:text-[32px] text-[#3A2D27] font-normal mb-4">
                Non-Eligible Items
              </h2>
              <p className="font-inter text-[15px] text-[#555] leading-[1.8] font-light mb-4">
                The following items are final sale unless they arrive damaged or defective:
              </p>
              <ul className="space-y-3 font-inter text-[15px] text-[#555] font-light list-disc pl-5 leading-[1.8]">
                <li>Custom-designed or bespoke jewelry pieces</li>
                <li>Engraved or personalized items</li>
                <li>Items altered or resized after purchase</li>
                <li>Items specifically marked as final sale</li>
              </ul>
            </div>

            {/* Refund Timeline */}
            <div className="border-t border-[#F5EFEB] pt-8">
              <h2 className="font-cormorant text-[28px] md:text-[32px] text-[#3A2D27] font-normal mb-4">
                USD Refund Timeline
              </h2>
              <p className="font-inter text-[15px] text-[#555] leading-[1.8] font-light">
                Once your return arrives at our inspection center, our Quality Assurance team verifies the piece and diamond certificate within 2 business days. Approved refunds are processed in US Dollars ($ USD) within 5 to 7 business days back to your original payment card or digital wallet.
              </p>
            </div>

            {/* Cancellation */}
            <div className="border-t border-[#F5EFEB] pt-8">
              <h2 className="font-cormorant text-[28px] md:text-[32px] text-[#3A2D27] font-normal mb-4">
                Order Cancellation
              </h2>
              <ul className="space-y-3 font-inter text-[15px] text-[#555] font-light list-disc pl-5 leading-[1.8]">
                <li><strong className="text-[#3A2D27] font-medium">Standard Orders:</strong> Can be canceled for a full refund anytime prior to FedEx&reg; dispatch.</li>
                <li><strong className="text-[#3A2D27] font-medium">Custom &amp; Personalized Orders:</strong> Can only be canceled within 24 hours of placement, provided crafting has not yet begun.</li>
              </ul>
            </div>

            {/* Link to Shipping & Lifetime Warranty */}
            <div className="border-t border-[#F5EFEB] pt-8">
              <div className="bg-[#F5EFEB] rounded-lg p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="font-cormorant text-[22px] text-[#3A2D27] font-normal">
                    Looking for FedEx&reg; Shipping or Lifetime Warranty coverage?
                  </h3>
                  <p className="font-inter text-[13.5px] text-[#555] font-light mt-1">
                    Review insured transit protection, signature rules, and complimentary 1st-year ring resizing.
                  </p>
                </div>
                <Link
                  href="/shipping-warranty"
                  className="shrink-0 px-6 py-3 bg-[#3A2D27] text-white font-inter text-[11px] font-medium uppercase tracking-[1.8px] hover:bg-[#CFA886] hover:text-[#211814] transition-colors text-center"
                >
                  Shipping &amp; Warranty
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
