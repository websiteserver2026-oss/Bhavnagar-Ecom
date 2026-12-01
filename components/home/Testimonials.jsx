"use client";

import { useState } from "react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const minSwipeDistance = 50;

  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const testimonials = [
    {
      stars: "★★★★★",
      text: '"I ordered the 14K White Gold Solitaire Ring for our anniversary and wear it every single day. The diamond fire is unreal in sunlight, and the velvet gift box felt truly Fifth Avenue luxury."',
      name: "Sophia M.",
      location: "New York, NY",
    },
    {
      stars: "★★★★★",
      text: '"I compared several online jewelers before choosing Blush & Brilliance. Their IGI-certified lab diamond gave us nearly double the carat size within our budget, with effortless insured FedEx delivery."',
      name: "Hannah R.",
      location: "Austin, TX",
    },
    {
      stars: "★★★★★",
      text: '"Fast insured delivery to California, gorgeous presentation, and the custom sizing was spot-on. I’ve shopped fine jewelry brands for years and Blush & Brilliance is worth every dollar."',
      name: "Claire T.",
      location: "Los Angeles, CA",
    },
  ];

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;

    if (distance > minSwipeDistance && activeIndex < testimonials.length - 1) {
      setActiveIndex((prev) => prev + 1);
    }
    if (distance < -minSwipeDistance && activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    }
  };

  return (
    <section id="testimonials" className="w-full bg-[#FDFCFB] py-20 px-6 sm:px-12 border-t border-[#E8DFD8] select-none">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-12 text-center">
          <span className="font-inter font-medium text-[11px] tracking-[2.5px] uppercase text-[#CFA886] mb-3">
            Verified US Collectors
          </span>
          <h2 className="font-cormorant font-normal text-[36px] sm:text-[40px] text-[#3A2D27] leading-tight">
            Stories of Everyday Luxury
          </h2>
          <div className="w-[60px] h-[1px] bg-[#CFA886] mt-5"></div>
        </div>

        {/* Testimonials Grid / Mobile Swipe Container */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className={`bg-[#F5EFEB] border border-[#E8DFD8] rounded-[8px] p-8 flex-col justify-between shadow-[0_2px_16px_rgba(58,45,39,0.04)] transition-transform duration-300 hover:-translate-y-1 ${
                idx === activeIndex ? "flex" : "hidden md:flex"
              }`}
            >
              <div>
                <div className="text-[#CFA886] text-[16px] tracking-[2px] mb-4">{t.stars}</div>
                <p className="font-cormorant italic text-[18px] text-[#3A2D27] leading-[1.7] mb-6">
                  {t.text}
                </p>
              </div>
              <div>
                <div className="w-[40px] h-[1px] bg-[#CFA886] mb-5"></div>
                <h4 className="font-inter font-medium text-[14px] text-[#3A2D27] mb-0.5">{t.name}</h4>
                <p className="font-inter font-light text-[12px] text-[#3A2D27]/65">{t.location}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Dot Indicators */}
        <div className="flex justify-center gap-2 mt-8 md:hidden">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-2 h-2 rounded-full transition-colors ${
                activeIndex === idx ? "bg-[#3A2D27]" : "bg-[#3A2D27]/20"
              }`}
              aria-label={`Go to review ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
