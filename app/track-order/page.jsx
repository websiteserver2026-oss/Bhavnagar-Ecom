import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TrackOrderClient from "@/components/track/TrackOrderClient";

export const metadata = {
  title: "Track Your Order | Blush & Brilliance",
  description:
    "Track your Blush & Brilliance lab-grown diamond jewelry order from studio crafting and IGI certification through insured FedEx US delivery.",
};

export const dynamic = "force-dynamic";

export default function TrackOrderPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#3A2D27]">
      <Navbar />
      <main className="flex-grow">
        <Suspense
          fallback={
            <div className="py-24 text-center font-inter text-[12px] uppercase tracking-[1.8px] text-[#3A2D27]/60">
              Loading Order Tracker...
            </div>
          }
        >
          <TrackOrderClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
