"use client";

import Link from "next/link";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";

const TOP_US_SHAPES = [
  { name: "Round", slug: "round", note: "Timeless Brilliance" },
  { name: "Oval", slug: "oval", note: "Elongated Sparkle" },
  { name: "Emerald", slug: "emerald", note: "Architectural Hall-of-Mirrors" },
  { name: "Cushion", slug: "cushion", note: "Soft Romantic Pillow" },
  { name: "Radiant", slug: "radiant", note: "Crushed Ice Fire" },
  { name: "Pear", slug: "pear", note: "Graceful Teardrop" },
  { name: "Marquise", slug: "marquise", note: "Regal Silhouette" },
  { name: "Princess", slug: "princess", note: "Modern Square Cut" },
];

export default function DiamondShapeBar() {
  return (
    <section className="w-full bg-[#FDFCFB] py-16 md:py-22 px-6 sm:px-8 lg:px-12 border-t border-[#E8DFD8]/70 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="font-inter font-medium text-[11px] tracking-[2.5px] uppercase text-[#CFA886] mb-3">
            Explore Iconic Cuts
          </span>
          <h2 className="font-cormorant font-normal text-[32px] sm:text-[38px] md:text-[42px] text-[#3A2D27] tracking-wide leading-tight">
            Shop by Diamond Shape
          </h2>
          <div className="w-12 h-[1px] bg-[#CFA886] my-5" />
          <p className="font-inter font-light text-[14px] text-[#3A2D27]/70 max-w-[480px]">
            Every diamond is hand-selected for optimal symmetry, fire, and optical perfection.
          </p>
        </div>

        {/* 8-Card Shape Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {TOP_US_SHAPES.map((shape) => (
            <Link
              key={shape.slug}
              href={`/shop?shape=${shape.slug}`}
              className="group bg-[#F5EFEB] hover:bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] rounded-md py-6 px-3 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(58,45,39,0.06)]"
            >
              <div className="w-14 h-14 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] group-hover:border-[#CFA886] flex items-center justify-center mb-3.5 transition-colors duration-300">
                <StoneShapeIcon
                  shapeId={shape.slug}
                  className="w-8 h-8 text-[#3A2D27] group-hover:text-[#CFA886] transition-colors duration-300"
                  strokeWidth={1.1}
                />
              </div>
              <span className="font-inter font-semibold text-[11px] tracking-[1.5px] uppercase text-[#3A2D27] group-hover:text-[#CFA886] transition-colors">
                {shape.name}
              </span>
              <span className="font-inter font-light text-[10px] text-[#3A2D27]/60 mt-1 line-clamp-1">
                {shape.note}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
