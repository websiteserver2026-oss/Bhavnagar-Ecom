import Link from "next/link";
import { ArrowRight } from "lucide-react";

const SUPABASE_IMG_BASE =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images";

const FEATURED_SETTINGS = [
  {
    name: "Cathedral",
    slug: "cathedral",
    note: "Sculpted arches lifting the center diamond for regal light play.",
    image: `${SUPABASE_IMG_BASE}/sample-catalog/p01-white-1.jpg`,
  },
  {
    name: "Hidden Halo",
    slug: "hidden-halo",
    note: "Clean solitaire silhouette crowned with an under-gallery pavé collar.",
    image: `${SUPABASE_IMG_BASE}/sample-catalog/p02-yellow-1.jpg`,
  },
  {
    name: "4-Prong Classic",
    slug: "4-prong",
    note: "Minimal claw architecture maximizing diamond surface brilliance.",
    image: `${SUPABASE_IMG_BASE}/sample-catalog/p04-white-1.jpg`,
  },
  {
    name: "Flush Bezel",
    slug: "bezel",
    note: "Modern tailored gold rim designed for snag-free everyday comfort.",
    image: `${SUPABASE_IMG_BASE}/sample-catalog/p06-yellow-1.jpg`,
  },
  {
    name: "Micro Pavé",
    slug: "micro-pave",
    note: "Precision-set melee stones creating continuous, seamless shimmer.",
    image: `${SUPABASE_IMG_BASE}/sample-catalog/micro-pave-white.jpg`,
  },
  {
    name: "Knife Edge",
    slug: "knife-edge",
    note: "Tapered architectural band directing all focus toward the center cut.",
    image: `${SUPABASE_IMG_BASE}/1784696365969-iocyogq.jpeg`,
  },
];

export default function SettingStyleShowcase() {
  return (
    <section className="w-full bg-[#F7F3EE] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#E5DCD2] select-none">
      <div className="w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#182C25] mb-3">
              <span className="w-5 h-[1px] bg-[#C9A47B]" aria-hidden="true" />
              Architectural Mountings
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#161210] tracking-tight leading-tight">
              Find Your Setting Style
            </h2>
          </div>

          <Link
            href="/our-craft"
            className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.8px] font-medium text-[#182C25] hover:text-[#9A744D] border-b border-[#182C25]/40 pb-1 self-start md:self-auto transition-colors"
          >
            Inspect Bench Craftsmanship <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_SETTINGS.map((style) => (
            <Link
              key={style.slug}
              href={`/shop?setting_style=${style.slug}`}
              className="group bg-[#FDFCFB] border border-[#E5DCD2] hover:border-[#182C25] p-5 flex items-center gap-5 transition-all duration-300 hover:shadow-[0_12px_28px_rgba(22,18,16,0.06)]"
            >
              <div className="w-24 h-24 shrink-0 overflow-hidden bg-[#EFE8DF] border border-[#EFE8DF]">
                <img
                  src={style.image}
                  alt={style.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="min-w-0">
                <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-[#9A744D]">
                  Setting Style
                </span>
                <h3 className="font-cormorant text-[24px] text-[#161210] group-hover:text-[#182C25] leading-snug transition-colors">
                  {style.name}
                </h3>
                <p className="font-inter font-light text-[12px] text-[#6E6059] leading-[1.55] mt-1 line-clamp-2">
                  {style.note}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
