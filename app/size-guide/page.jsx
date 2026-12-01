import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "US Ring & Jewelry Size Guide | Blush & Brilliance",
  description: "Find your perfect fit. Use our US size guide to determine the exact size for engagement rings, wedding bands, bracelets, and necklaces.",
};

export default function SizeGuidePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB]">
      <Navbar />

      <main className="flex-grow">
        {/* Page Header */}
        <section className="w-full bg-[#3A2D27] py-20 text-center px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-cormorant italic text-[40px] md:text-[52px] text-white leading-tight font-normal">
              Size Guide
            </h1>
            <p className="font-inter text-[14px] md:text-[15px] text-[#CFA886] tracking-[0.05em] font-light mt-3">
              Find your perfect fit
            </p>
          </div>
        </section>

        {/* SECTION 1 — Ring Sizes */}
        <section className="py-[60px] px-4 md:px-0">
          <div className="max-w-[860px] mx-auto">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-[#3A2D27] font-normal text-center">
              Ring Sizes
            </h2>
            <div className="w-[60px] h-[1px] bg-[#CFA886] mx-auto mt-4 mb-8"></div>
            
            <p className="font-inter text-[16px] text-[#555] leading-[1.8] font-light text-center mb-8">
              Not sure of your ring size? Use our guide below to find your perfect fit. If you&apos;re between sizes, we recommend choosing the larger size.
            </p>

            <div className="overflow-x-auto border border-[#E5E7EB] rounded-lg">
              <table className="w-full text-left border-collapse font-inter text-[14px]">
                <thead>
                  <tr className="bg-[#3A2D27] text-white">
                    <th className="py-4 px-6 font-medium">US Ring Size</th>
                    <th className="py-4 px-6 font-medium">Inside Diameter (mm)</th>
                    <th className="py-4 px-6 font-medium">Inside Circumference (mm)</th>
                  </tr>
                </thead>
                <tbody className="text-[#555]">
                  <tr className="bg-white border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">US 3</td>
                    <td className="py-4 px-6">14.1 mm</td>
                    <td className="py-4 px-6">44.2 mm</td>
                  </tr>
                  <tr className="bg-[#F5EFEB] border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">US 4</td>
                    <td className="py-4 px-6">14.9 mm</td>
                    <td className="py-4 px-6">46.8 mm</td>
                  </tr>
                  <tr className="bg-white border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">US 4.5</td>
                    <td className="py-4 px-6">15.3 mm</td>
                    <td className="py-4 px-6">48.0 mm</td>
                  </tr>
                  <tr className="bg-[#F5EFEB] border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">US 5</td>
                    <td className="py-4 px-6">15.7 mm</td>
                    <td className="py-4 px-6">49.3 mm</td>
                  </tr>
                  <tr className="bg-white border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">US 5.5</td>
                    <td className="py-4 px-6">16.1 mm</td>
                    <td className="py-4 px-6">50.6 mm</td>
                  </tr>
                  <tr className="bg-[#F5EFEB] border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">US 6</td>
                    <td className="py-4 px-6">16.5 mm</td>
                    <td className="py-4 px-6">51.9 mm</td>
                  </tr>
                  <tr className="bg-white border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">US 6.5</td>
                    <td className="py-4 px-6">16.9 mm</td>
                    <td className="py-4 px-6">53.1 mm</td>
                  </tr>
                  <tr className="bg-[#F5EFEB] border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">US 7</td>
                    <td className="py-4 px-6">17.3 mm</td>
                    <td className="py-4 px-6">54.4 mm</td>
                  </tr>
                  <tr className="bg-white border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">US 7.5</td>
                    <td className="py-4 px-6">17.7 mm</td>
                    <td className="py-4 px-6">55.7 mm</td>
                  </tr>
                  <tr className="bg-[#F5EFEB] border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">US 8</td>
                    <td className="py-4 px-6">18.1 mm</td>
                    <td className="py-4 px-6">57.0 mm</td>
                  </tr>
                  <tr className="bg-white border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">US 8.5</td>
                    <td className="py-4 px-6">18.5 mm</td>
                    <td className="py-4 px-6">58.3 mm</td>
                  </tr>
                  <tr className="bg-[#F5EFEB] border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">US 9</td>
                    <td className="py-4 px-6">19.0 mm</td>
                    <td className="py-4 px-6">59.5 mm</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">US 10</td>
                    <td className="py-4 px-6">19.8 mm</td>
                    <td className="py-4 px-6">62.1 mm</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 2 — How to Measure at Home */}
        <section className="py-[60px] bg-white border-t border-[#F5EFEB] px-4 md:px-0">
          <div className="max-w-[860px] mx-auto">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-[#3A2D27] font-normal text-center">
              How to Measure at Home
            </h2>
            <div className="w-[60px] h-[1px] bg-[#CFA886] mx-auto mt-4 mb-8"></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Step 1 */}
              <div className="bg-[#F5EFEB] rounded-lg p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-sm">
                <div>
                  <span className="font-inter text-[11px] text-[#CFA886] tracking-[1.5px] font-semibold uppercase block mb-2">
                    Step 01
                  </span>
                  <h3 className="font-cormorant text-[20px] text-[#3A2D27] font-medium mb-3">
                    Use a Strip of Paper
                  </h3>
                  <p className="font-inter text-[14px] text-[#555] leading-relaxed font-light">
                    Wrap a thin strip of paper around your finger. Mark where it overlaps.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-[#F5EFEB] rounded-lg p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-sm">
                <div>
                  <span className="font-inter text-[11px] text-[#CFA886] tracking-[1.5px] font-semibold uppercase block mb-2">
                    Step 02
                  </span>
                  <h3 className="font-cormorant text-[20px] text-[#3A2D27] font-medium mb-3">
                    Measure the Length
                  </h3>
                  <p className="font-inter text-[14px] text-[#555] leading-relaxed font-light">
                    Lay the paper flat and measure in millimeters with a ruler (or divide by 25.4 for inches).
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-[#F5EFEB] rounded-lg p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-sm">
                <div>
                  <span className="font-inter text-[11px] text-[#CFA886] tracking-[1.5px] font-semibold uppercase block mb-2">
                    Step 03
                  </span>
                  <h3 className="font-cormorant text-[20px] text-[#3A2D27] font-medium mb-3">
                    Find Your Size
                  </h3>
                  <p className="font-inter text-[14px] text-[#555] leading-relaxed font-light">
                    Match your measurement to the diameter column in the table above.
                  </p>
                </div>
              </div>
            </div>

            {/* Tip & Complimentary Resizing Box */}
            <div className="space-y-4">
              <div className="bg-[#F5EFEB] rounded-lg p-6 border-l-4 border-[#CFA886]">
                <p className="font-inter text-[15px] text-[#555] leading-relaxed font-normal">
                  💡 <strong className="text-[#3A2D27] font-medium">Pro Tip:</strong> Measure your finger in the evening when fingers are slightly warmer. For wide bands (5mm or thicker), we recommend sizing up 0.5 US size for comfort.
                </p>
              </div>
              <div className="border border-[#E8DFD8] bg-white rounded-lg p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="font-cormorant text-[22px] text-[#3A2D27] font-normal">
                    Complimentary 1st-Year Ring Resizing
                  </h3>
                  <p className="font-inter text-[13.5px] text-[#555] font-light mt-1">
                    Surprise proposal? Enjoy one complimentary resize within 1 full US size during your first year.
                  </p>
                </div>
                <Link
                  href="/shipping-warranty"
                  className="shrink-0 px-5 py-2.5 bg-[#3A2D27] text-white font-inter text-[11px] font-medium uppercase tracking-[1.6px] hover:bg-[#CFA886] hover:text-[#211814] transition-colors text-center"
                >
                  Warranty Details
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — Bangle & Bracelet Sizes */}
        <section className="py-[60px] bg-white border-t border-[#F5EFEB] px-4 md:px-0">
          <div className="max-w-[860px] mx-auto">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-[#3A2D27] font-normal text-center">
              Bangle & Bracelet Sizes
            </h2>
            <div className="w-[60px] h-[1px] bg-[#CFA886] mx-auto mt-4 mb-8"></div>

            <div className="overflow-x-auto border border-[#E5E7EB] rounded-lg">
              <table className="w-full text-left border-collapse font-inter text-[14px]">
                <thead>
                  <tr className="bg-[#3A2D27] text-white">
                    <th className="py-4 px-6 font-medium">Size</th>
                    <th className="py-4 px-6 font-medium">Inner Diameter</th>
                    <th className="py-4 px-6 font-medium">Fits Wrist Up To</th>
                  </tr>
                </thead>
                <tbody className="text-[#555]">
                  <tr className="bg-white border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">Small (S)</td>
                    <td className="py-4 px-6">58mm</td>
                    <td className="py-4 px-6">6.5 inches</td>
                  </tr>
                  <tr className="bg-[#F5EFEB] border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">Medium (M)</td>
                    <td className="py-4 px-6">60mm</td>
                    <td className="py-4 px-6">7 inches</td>
                  </tr>
                  <tr className="bg-white border-b border-[#E5E7EB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">Large (L)</td>
                    <td className="py-4 px-6">64mm</td>
                    <td className="py-4 px-6">7.5 inches</td>
                  </tr>
                  <tr className="bg-[#F5EFEB]">
                    <td className="py-4 px-6 font-medium text-[#3A2D27]">Extra Large (XL)</td>
                    <td className="py-4 px-6">68mm</td>
                    <td className="py-4 px-6">8 inches</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 4 — Necklace Lengths */}
        <section className="py-[60px] bg-white border-t border-[#F5EFEB] px-4 md:px-0">
          <div className="max-w-[860px] mx-auto">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-[#3A2D27] font-normal text-center">
              Necklace Lengths
            </h2>
            <div className="w-[60px] h-[1px] bg-[#CFA886] mx-auto mt-4 mb-8"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {/* Card 1 */}
              <div className="bg-[#F5EFEB] rounded-lg p-6 transition-all duration-300 hover:shadow-sm">
                <span className="font-cormorant text-[24px] text-[#3A2D27] font-normal block mb-2">
                  14 inch
                </span>
                <p className="font-inter text-[13px] text-[#CFA886] font-medium tracking-wider uppercase mb-3">
                  Collarbone
                </p>
                <p className="font-inter text-[14px] text-[#555] leading-relaxed font-light">
                  Sits at the collarbone. Perfect for pendants.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-[#F5EFEB] rounded-lg p-6 transition-all duration-300 hover:shadow-sm">
                <span className="font-cormorant text-[24px] text-[#3A2D27] font-normal block mb-2">
                  16 inch
                </span>
                <p className="font-inter text-[13px] text-[#CFA886] font-medium tracking-wider uppercase mb-3">
                  Below Collarbone
                </p>
                <p className="font-inter text-[14px] text-[#555] leading-relaxed font-light">
                  Sits just below the collarbone. Most popular length.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-[#F5EFEB] rounded-lg p-6 transition-all duration-300 hover:shadow-sm">
                <span className="font-cormorant text-[24px] text-[#3A2D27] font-normal block mb-2">
                  18 inch
                </span>
                <p className="font-inter text-[13px] text-[#CFA886] font-medium tracking-wider uppercase mb-3">
                  Neckline
                </p>
                <p className="font-inter text-[14px] text-[#555] leading-relaxed font-light">
                  Falls at the neckline. Versatile, suits all necklines.
                </p>
              </div>

              {/* Card 4 */}
              <div className="bg-[#F5EFEB] rounded-lg p-6 transition-all duration-300 hover:shadow-sm">
                <span className="font-cormorant text-[24px] text-[#3A2D27] font-normal block mb-2">
                  20 inch
                </span>
                <p className="font-inter text-[13px] text-[#CFA886] font-medium tracking-wider uppercase mb-3">
                  Below Neckline
                </p>
                <p className="font-inter text-[14px] text-[#555] leading-relaxed font-light">
                  Falls below the neckline. Great for longer pendants.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
