import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JewelryCareExperience from "@/components/care/JewelryCareExperience";

export const metadata = {
  title: "Fine Jewelry Care & Cleaning Guide | Blush & Brilliance",
  description:
    "Keep your lab-grown diamond rings, earrings, and solid 14K/18K gold luminous with our safe 5-step home wash, precious metal care guide, and annual studio servicing.",
};

export default function CarePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB]">
      <Navbar />
      <main className="flex-grow">
        <JewelryCareExperience />
      </main>
      <Footer />
    </div>
  );
}
