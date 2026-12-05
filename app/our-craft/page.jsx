import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CraftShowcase from "@/components/craft/CraftShowcase";

export const metadata = {
  title: "Our Craft & Atelier Process | Blush & Brilliance",
  description:
    "Explore the four-stage bench process behind every Blush & Brilliance lab-grown diamond piece: 0.05 mm CAD calibration, recycled 14K/18K gold casting, microscopic setting, and IGI inspection.",
};

export default function OurCraftPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] overflow-x-clip">
      <Navbar />
      <main className="flex-grow min-w-0">
        <CraftShowcase />
      </main>
      <Footer />
    </div>
  );
}
