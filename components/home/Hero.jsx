"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Gem, ShieldCheck, Truck } from "lucide-react";

export default function Hero() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      gsap.set(
        [".hero-eyebrow", ".hero-headline", ".hero-divider", ".hero-subheadline", ".hero-cta", ".hero-trust"],
        { opacity: 0, y: 24 }
      );

      tl.to(".hero-eyebrow", {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
      })
        .to(
          ".hero-headline",
          {
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .to(
          ".hero-divider",
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.7"
        )
        .to(
          ".hero-subheadline",
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
          },
          "-=0.65"
        )
        .to(
          ".hero-cta",
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .to(
          ".hero-trust",
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
          },
          "-=0.6"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[calc(100svh-114px)] lg:min-h-[620px] xl:min-h-[680px] flex items-end md:items-center overflow-hidden select-none bg-[#050505]"
    >
      {/* Editorial Black & Diamond Contrast Backdrop (placed strictly below Navbar) */}
      <img
        src="https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/hero-editorial-contrast.png"
        alt="Fine Diamond Jewelry Collection — Blush & Brilliance"
        className="absolute inset-0 w-full h-full object-cover object-right z-0"
        loading="eager"
      />

      {/* Directional Black Gradient Scrim for Left Typography & Clean Edge Fade */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/60 to-transparent md:bg-gradient-to-r md:from-[#050505] md:via-[#050505]/70 md:to-transparent z-0" />

      {/* Editorial Content Column */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-16 lg:px-10 py-14 md:py-20">
        <div className="max-w-[560px]">
          {/* Eyebrow Pill */}
          <div className="hero-eyebrow inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#CFA886]/45 bg-[#050505]/60 backdrop-blur-sm mb-6 opacity-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#CFA886]" />
            <span className="font-inter text-[10px] sm:text-[11px] font-medium uppercase tracking-[2.2px] text-[#E8DFD8]">
              Ethically Grown &bull; 14K Gold &amp; Platinum
            </span>
          </div>

          {/* High-Contrast Pearl White Serif Headline */}
          <h1 className="hero-headline font-serif font-light text-[38px] min-[375px]:text-[44px] sm:text-[60px] md:text-[70px] lg:text-[78px] text-[#FDFCFB] leading-[1.03] tracking-tight opacity-0">
            Brilliance Crafted
            <span className="block italic text-[#CFA886]">for Every Promise.</span>
          </h1>

          {/* Decorative Divider */}
          <div className="hero-divider flex items-center gap-4 mt-6 opacity-0">
            <div className="h-[1px] w-14 bg-[#CFA886]/60" />
            <Gem className="w-4 h-4 text-[#CFA886] stroke-[1.5]" />
            <div className="h-[1px] w-14 bg-[#CFA886]/60" />
          </div>

          {/* Subheadline */}
          <p className="hero-subheadline font-sans font-light text-[15px] sm:text-[17px] text-[#E8DFD8]/90 leading-[1.75] mt-6 max-w-[450px] opacity-0">
            IGI &amp; GIA certified lab-grown diamond engagement rings and everyday fine jewelry — designed in warm luxury for modern milestones.
          </p>

          {/* CTA Buttons */}
          <div className="hero-cta flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8 md:mt-10 opacity-0">
            <Link
              href="/shop"
              className="inline-block text-center bg-[#CFA886] text-[#1A1310] font-sans font-semibold text-[11px] sm:text-[12px] uppercase tracking-[2.2px] px-7 sm:px-8 py-[16px] transition-all duration-300 hover:bg-[#FDFCFB] hover:text-[#3A2D27] shadow-lg"
            >
              EXPLORE FINE JEWELRY &rarr;
            </Link>

            <Link
              href="/custom-order"
              className="inline-block text-center bg-[#050505]/50 backdrop-blur-md border border-[#E8DFD8]/55 text-[#FDFCFB] font-sans font-medium text-[11px] sm:text-[12px] uppercase tracking-[2.2px] px-7 sm:px-8 py-[16px] transition-all duration-300 hover:bg-[#FDFCFB] hover:text-[#3A2D27] hover:border-[#FDFCFB]"
            >
              DESIGN YOUR OWN &rarr;
            </Link>
          </div>

          {/* Contrast Trust Badges */}
          <div className="hero-trust flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-8 mt-10 md:mt-12 pt-6 border-t border-[#E8DFD8]/15 opacity-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full border border-[#CFA886]/50 bg-[#050505]/60 flex items-center justify-center shrink-0">
                <Gem className="w-4 h-4 text-[#CFA886] stroke-[1.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-semibold text-[10px] uppercase tracking-[0.12em] text-[#FDFCFB]">
                  IGI &amp; GIA
                </span>
                <span className="font-sans text-[10px] text-[#E8DFD8]/75">Certified Diamonds</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full border border-[#CFA886]/50 bg-[#050505]/60 flex items-center justify-center shrink-0">
                <Truck className="w-4 h-4 text-[#CFA886] stroke-[1.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-semibold text-[10px] uppercase tracking-[0.12em] text-[#FDFCFB]">
                  Insured US Delivery
                </span>
                <span className="font-sans text-[10px] text-[#E8DFD8]/75">Free Express Shipping</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full border border-[#CFA886]/50 bg-[#050505]/60 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#CFA886] stroke-[1.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-semibold text-[10px] uppercase tracking-[0.12em] text-[#FDFCFB]">
                  30-Day Returns
                </span>
                <span className="font-sans text-[10px] text-[#E8DFD8]/75">Lifetime Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
