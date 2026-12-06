"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const HERO_VIDEO_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-videos/editorial/hero-atelier-emerald.mp4";

const HERO_POSTER_URL =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/editorial/hero-atelier-emerald-poster.jpg?v=2";

// Exact 1920x1080 region covering the bottom-right corner mark with radial feather margin
const PATCH_X = 1692;
const PATCH_Y = 852;
const PATCH_W = 95;
const PATCH_H = 94;

export default function Hero() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    const sampleW = PATCH_W + 4;
    const sampleH = PATCH_H + 4;
    const sampleCanvas = document.createElement("canvas");
    sampleCanvas.width = sampleW;
    sampleCanvas.height = sampleH;
    const sctx = sampleCanvas.getContext("2d", { willReadFrequently: true });
    if (!sctx) return;

    const outImage = ctx.createImageData(PATCH_W, PATCH_H);
    const od = outImage.data;

    let rafId = null;
    let vfcId = null;
    let cancelled = false;

    const syncOverlayBox = () => {
      const cw = video.clientWidth;
      const ch = video.clientHeight;
      const vw = video.videoWidth || 1920;
      const vh = video.videoHeight || 1080;
      if (!cw || !ch) return;

      const scale = Math.max(cw / vw, ch / vh);
      const renderedW = vw * scale;
      const renderedH = vh * scale;
      const offsetX = (cw - renderedW) / 2;
      const offsetY = (ch - renderedH) / 2;

      const destX = offsetX + PATCH_X * scale;
      const destY = offsetY + PATCH_Y * scale;
      const destW = PATCH_W * scale;
      const destH = PATCH_H * scale;

      // Hide patch smoothly if object-cover ever crops that corner outside viewport
      if (destX >= cw || destY >= ch || destX + destW <= 0 || destY + destH <= 0) {
        canvas.style.opacity = "0";
        return;
      }

      canvas.style.left = `${destX}px`;
      canvas.style.top = `${destY}px`;
      canvas.style.width = `${destW}px`;
      canvas.style.height = `${destH}px`;
    };

    const renderPatchFrame = () => {
      if (cancelled || video.readyState < 2) return;

      try {
        sctx.drawImage(
          video,
          PATCH_X - 2,
          PATCH_Y - 2,
          sampleW,
          sampleH,
          0,
          0,
          sampleW,
          sampleH
        );
        const d = sctx.getImageData(0, 0, sampleW, sampleH).data;

        for (let y = 0; y < PATCH_H; y++) {
          const v = (y + 1) / (PATCH_H + 1);
          const dy = Math.abs(v - 0.5) * 2;
          const topIdx = (1 * sampleW + 2) * 4;
          const botIdx = ((PATCH_H + 2) * sampleW + 2) * 4;
          const leftIdx = ((y + 2) * sampleW + 1) * 4;
          const rightIdx = ((y + 2) * sampleW + (PATCH_W + 2)) * 4;

          const lr = d[leftIdx];
          const lg = d[leftIdx + 1];
          const lb = d[leftIdx + 2];
          const rr = d[rightIdx];
          const rg = d[rightIdx + 1];
          const rb = d[rightIdx + 2];

          for (let x = 0; x < PATCH_W; x++) {
            const u = (x + 1) / (PATCH_W + 1);
            const tCol = topIdx + x * 4;
            const bCol = botIdx + x * 4;

            const hr = lr * (1 - u) + rr * u;
            const hg = lg * (1 - u) + rg * u;
            const hb = lb * (1 - u) + rb * u;

            const vr = d[tCol] * (1 - v) + d[bCol] * v;
            const vg = d[tCol + 1] * (1 - v) + d[bCol + 1] * v;
            const vb = d[tCol + 2] * (1 - v) + d[bCol + 2] * v;

            const dx = Math.abs(u - 0.5) * 2;
            const dist = Math.min(1, Math.hypot(dx, dy));
            const alpha =
              dist < 0.72
                ? 255
                : Math.max(0, Math.round(255 * (1 - (dist - 0.72) / 0.28)));

            const oi = (y * PATCH_W + x) * 4;
            od[oi] = Math.round((hr + vr) * 0.5);
            od[oi + 1] = Math.round((hg + vg) * 0.5);
            od[oi + 2] = Math.round((hb + vb) * 0.5);
            od[oi + 3] = alpha;
          }
        }

        ctx.putImageData(outImage, 0, 0);
        canvas.style.opacity = "1";
      } catch {
        canvas.style.opacity = "0";
      }
    };

    const scheduleNextFrame = () => {
      if (cancelled) return;
      if (typeof video.requestVideoFrameCallback === "function") {
        vfcId = video.requestVideoFrameCallback(() => {
          syncOverlayBox();
          renderPatchFrame();
          scheduleNextFrame();
        });
      } else {
        rafId = window.requestAnimationFrame(() => {
          syncOverlayBox();
          renderPatchFrame();
          scheduleNextFrame();
        });
      }
    };

    const handleLoadedData = () => {
      syncOverlayBox();
      renderPatchFrame();
    };

    video.addEventListener("loadeddata", handleLoadedData);
    window.addEventListener("resize", syncOverlayBox);
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(syncOverlayBox)
        : null;
    resizeObserver?.observe(video);

    if (video.readyState >= 2) {
      handleLoadedData();
    }
    scheduleNextFrame();

    return () => {
      cancelled = true;
      video.removeEventListener("loadeddata", handleLoadedData);
      window.removeEventListener("resize", syncOverlayBox);
      resizeObserver?.disconnect();
      if (vfcId !== null && typeof video.cancelVideoFrameCallback === "function") {
        video.cancelVideoFrameCallback(vfcId);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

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
        crossOrigin="anonymous"
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="auto"
        className="w-full aspect-video md:aspect-auto md:h-[calc(100svh-104px)] md:min-h-[540px] md:max-h-[820px] block object-cover object-center"
      />

      {/* Real-time feathered satin patch aligned pixel-accurately to video coordinates */}
      <canvas
        ref={canvasRef}
        width={PATCH_W}
        height={PATCH_H}
        aria-hidden="true"
        className="pointer-events-none absolute z-10 opacity-0 transition-opacity duration-150"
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
