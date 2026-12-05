import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DiamondEducationHub from "@/components/learn/DiamondEducationHub";

export const metadata = {
  title: "Diamond & Metal Education Guide | Blush & Brilliance",
  description:
    "Explore our interactive 4Cs guide, diamond shape ratios, 14K vs 18K gold & platinum comparison, and CVD vs HPHT lab-grown diamond science.",
};

export default function LearnPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] overflow-x-clip">
      <Navbar />
      <main className="flex-grow min-w-0">
        <DiamondEducationHub />
      </main>
      <Footer />
    </div>
  );
}
