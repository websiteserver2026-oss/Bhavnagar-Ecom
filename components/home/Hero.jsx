"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const HERO_VIDEO_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-videos/editorial/hero-atelier-emerald.mp4";

const HERO_POSTER_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/hero-atelier-emerald-poster.jpg";

export default function Hero() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const handleToggleAudio = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted && videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  return (
    <section
      aria-label="Blush & Brilliance Atelier Film"
      className="relative w-full bg-[#161210] overflow-hidden select-none"
    >
      <video
        ref={videoRef}
        src={HERO_VIDEO_URL}
        poster={HERO_POSTER_URL}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="auto"
        className="w-full aspect-video md:aspect-auto md:h-[calc(100svh-104px)] md:min-h-[540px] md:max-h-[820px] block object-cover object-center"
      />

      <button
        type="button"
        onClick={handleToggleAudio}
        aria-label={isMuted ? "Unmute hero video" : "Mute hero video"}
        className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 z-20 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#161210]/75 hover:bg-[#161210]/95 backdrop-blur-md border border-[#D6B58B]/50 text-[#FDFCFB] font-inter text-[10px] sm:text-[11px] uppercase tracking-[1.6px] transition-colors shadow-lg"
      >
        {isMuted ? (
          <>
            <VolumeX className="w-3.5 h-3.5 text-[#D6B58B]" />
            <span>Unmute</span>
          </>
        ) : (
          <>
            <Volume2 className="w-3.5 h-3.5 text-[#D6B58B]" />
            <span>Mute</span>
          </>
        )}
      </button>
    </section>
  );
}
