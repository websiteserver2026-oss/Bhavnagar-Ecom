import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SizeGuideExperience from "@/components/size-guide/SizeGuideExperience";

export const metadata = {
  title: "US Ring, Bracelet & Necklace Size Guide | Blush & Brilliance",
  description:
    "Find your exact US ring size with our interactive millimeter & inch converter, compare US diamond tennis bracelet and bangle clearances, and preview 14–20 inch necklace lengths.",
};

export default function SizeGuidePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] overflow-x-clip">
      <Navbar />
      <main className="flex-grow min-w-0">
        <SizeGuideExperience />
      </main>
      <Footer />
    </div>
  );
}
