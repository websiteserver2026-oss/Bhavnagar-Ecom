import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CertificatePortal from "@/components/certificate/CertificatePortal";

export const metadata = {
  title: "IGI & GIA Diamond Certification | Blush & Brilliance",
  description:
    "Explore our interactive Sample IGI Diamond Report walkthrough, verify report numbers online with IGI or GIA, and learn what paperwork arrives with every Blush & Brilliance order.",
};

export default function CertificatePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB]">
      <Navbar />
      <main className="flex-grow">
        <CertificatePortal />
      </main>
      <Footer />
    </div>
  );
}
