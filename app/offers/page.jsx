import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import OffersExperience from "@/components/offers/OffersExperience";

export const metadata = {
  title: "Private Offers & Curated Markdowns | Blush & Brilliance",
  description:
    "Explore limited-time privileges and seasonal markdowns on IGI and GIA-certified lab-grown diamond rings, earrings, pendants, and solid 14K/18K gold jewelry.",
};

export default function OffersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB]">
      <Navbar />
      <main className="flex-grow">
        <OffersExperience />
      </main>
      <Footer />
    </div>
  );
}
