import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AboutExperience from "@/components/about/AboutExperience";

export const metadata = {
  title: "About Us | Blush & Brilliance",
  description:
    "Discover how Blush & Brilliance brings IGI & GIA certified lab-grown diamonds and solid 14K/18K gold craftsmanship direct from master cutters to US collectors.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] overflow-x-clip">
      <Navbar />
      <main className="flex-grow min-w-0">
        <AboutExperience />
      </main>
      <Footer />
    </div>
  );
}
