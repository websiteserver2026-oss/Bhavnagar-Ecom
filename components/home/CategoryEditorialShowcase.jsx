import Link from "next/link";
import { ArrowRight } from "lucide-react";

const SUPABASE_IMG_BASE =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images";

const EDITORIAL_CATEGORIES = [
  {
    name: "Engagement & Rings",
    tagline: "Oval solitaires, hidden halos & pavé bands",
    slug: "rings",
    image: `${SUPABASE_IMG_BASE}/sample-catalog/p01-white-1.jpg`,
  },
  {
    name: "Diamond Earrings",
    tagline: "4-prong studs & pear halo huggies",
    slug: "earrings",
    image: `${SUPABASE_IMG_BASE}/sample-catalog/p04-white-1.jpg`,
  },
  {
    name: "Necklaces & Pendants",
    tagline: "Floating bezels & three-stone silhouettes",
    slug: "necklaces",
    image: `${SUPABASE_IMG_BASE}/sample-catalog/p06-yellow-1.jpg`,
  },
  {
    name: "Tennis Bracelets",
    tagline: "Fluid everyday wrist radiance",
    slug: "bracelets",
    image: `${SUPABASE_IMG_BASE}/sample-catalog/p08-bracelet-1.jpg`,
  },
  {
    name: "Solitaire Pendants",
    tagline: "Sculpted emerald-cut brilliance",
    slug: "pendants",
    image: `${SUPABASE_IMG_BASE}/sample-catalog/p07-pendant-1.jpg`,
  },
  {
    name: "Bridal & Wedding Sets",
    tagline: "Flush-fitted pairs built to layer",
    slug: "sets",
    image: `${SUPABASE_IMG_BASE}/sample-catalog/p10-bridal-1.jpg`,
  },
];

export default function CategoryEditorialShowcase() {
  return (
    <section className="w-full bg-[#EFE8DF] py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#DFD3C3] select-none">
      <div className="w-full">
        {/* Asymmetric Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#182C25] mb-3">
              <span className="w-5 h-[1px] bg-[#9A744D]" aria-hidden="true" />
              Fine Jewelry Categories
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-[#161210] tracking-tight leading-tight">
              Shop by Category
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.8px] font-medium text-[#161210] hover:text-[#182C25] border-b border-[#161210] pb-1 self-start md:self-auto transition-colors"
          >
            Browse All Categories <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 3x2 / 6-Column Portrait Lookbook Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {EDITORIAL_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/shop?category=${category.slug}`}
              className="group relative bg-[#FDFCFB] border border-[#DFD3C3] hover:border-[#182C25] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(22,18,16,0.08)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F3EE]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="p-6 flex items-center justify-between gap-4 bg-[#FDFCFB] border-t border-[#EFE8DF]">
                <div>
                  <h3 className="font-cormorant text-[26px] font-normal text-[#161210] group-hover:text-[#182C25] leading-tight transition-colors">
                    {category.name}
                  </h3>
                  <p className="font-inter font-light text-[12.5px] text-[#6E6059] mt-1">
                    {category.tagline}
                  </p>
                </div>

                <span className="w-9 h-9 rounded-full border border-[#DFD3C3] group-hover:bg-[#182C25] group-hover:border-[#182C25] flex items-center justify-center shrink-0 transition-colors">
                  <ArrowRight className="w-4 h-4 text-[#161210] group-hover:text-[#D6B48F] transition-colors" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
