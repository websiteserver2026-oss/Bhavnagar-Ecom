"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";

const TOP_US_SHAPES = [
  { name: "Round", slug: "round", note: "58-Facet Classic" },
  { name: "Oval", slug: "oval", note: "Elongated Fire" },
  { name: "Emerald", slug: "emerald", note: "Step-Cut Mirror" },
  { name: "Cushion", slug: "cushion", note: "Soft Romantic" },
  { name: "Radiant", slug: "radiant", note: "Crushed Ice Spark" },
  { name: "Pear", slug: "pear", note: "Teardrop Profile" },
  { name: "Marquise", slug: "marquise", note: "Regal Marquise" },
  { name: "Princess", slug: "princess", note: "Architectural Square" },
];

export default function DiamondShapeBar() {
  return (
    <section className="w-full bg-[#FDFCFB] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#E5DCD2] select-none">
      <div className="w-full">
        {/* Editorial Split Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#182C25] mb-3">
              <span className="w-5 h-[1px] bg-[#C9A47B]" aria-hidden="true" />
              Signature Proportions
            </span>
            <h2 className="font-cormorant font-normal text-[34px] sm:text-[42px] text-[#161210] tracking-tight leading-tight">
              Shop by Diamond Shape
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="font-inter font-light text-[13.5px] text-[#5C4E47] max-w-[340px]">
              Every IGI &amp; GIA stone is hand-selected for ideal symmetry, table ratio, and optical fire.
            </p>
            <Link
              href="/learn"
              className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.6px] font-medium text-[#182C25] hover:text-[#9A744D] border-b border-[#182C25]/40 pb-1 whitespace-nowrap self-start sm:self-center transition-colors"
            >
              Compare Shapes in Guide <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 8-Card Shape Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
          {TOP_US_SHAPES.map((shape) => (
            <Link
              key={shape.slug}
              href={`/shop?shape=${shape.slug}`}
              className="group bg-[#F5EFEB]/75 hover:bg-white border border-[#E5DCD2] hover:border-[#182C25] py-6 px-3 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(24,44,37,0.08)]"
            >
              <div className="w-14 h-14 rounded-full bg-white group-hover:bg-[#182C25] border border-[#E5DCD2] group-hover:border-[#182C25] flex items-center justify-center mb-3.5 transition-colors duration-300">
                <StoneShapeIcon
                  shapeId={shape.slug}
                  className="w-8 h-8 text-[#161210] group-hover:text-[#D6B48F] transition-colors duration-300"
                  strokeWidth={1.15}
                />
              </div>
              <span className="font-inter font-semibold text-[11px] tracking-[1.5px] uppercase text-[#161210] group-hover:text-[#182C25] transition-colors">
                {shape.name}
              </span>
              <span className="font-inter font-light text-[10.5px] text-[#6E6059] mt-1 line-clamp-1">
                {shape.note}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
