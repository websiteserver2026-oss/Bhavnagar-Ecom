import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhyLabGrownExperience from "@/components/why/WhyLabGrownExperience";

export const metadata = {
  title: "Why Lab-Grown Diamonds | Blush & Brilliance",
  description:
    "Compare optical properties, carat-for-budget value, IGI & GIA certification standards, and solid 14K gold craftsmanship at Blush & Brilliance.",
};

export default function WhyLabGrownPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] overflow-x-clip">
      <Navbar />
      <main className="flex-grow min-w-0">
        <WhyLabGrownExperience />
      </main>
      <Footer />
    </div>
  );
}
