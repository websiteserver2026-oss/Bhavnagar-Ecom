"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { X, Search, ArrowRight } from "lucide-react";
import useDebounce from "@/lib/useDebounce";
import { supabase, mapSupabaseProduct } from "@/lib/supabase";
import { calculateProductPrice } from "@/lib/priceUtils";
import { SETTING_STYLES } from "@/lib/constants";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";

const STORAGE_BASE =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/sample-catalog";

const US_SEARCH_CATEGORIES = [
  { name: "Engagement & Rings", keyword: "rings", slug: "rings", image: `${STORAGE_BASE}/p01-white-1.jpg` },
  { name: "Diamond Earrings", keyword: "earrings studs huggie", slug: "earrings", image: `${STORAGE_BASE}/p04-white-1.jpg` },
  { name: "Necklaces", keyword: "necklaces floating chain", slug: "necklaces", image: `${STORAGE_BASE}/p06-yellow-1.jpg` },
  { name: "Pendants", keyword: "pendants emerald chain", slug: "pendants", image: `${STORAGE_BASE}/p07-pendant-1.jpg` },
  { name: "Tennis Bracelets", keyword: "bracelets tennis", slug: "bracelets", image: `${STORAGE_BASE}/p08-bracelet-1.jpg` },
  { name: "Diamond Bangles", keyword: "bangles cuff oval", slug: "bangles", image: `${STORAGE_BASE}/p09-bangle-1.jpg` },
  { name: "Bridal Sets", keyword: "bridal sets wedding", slug: "sets", image: `${STORAGE_BASE}/p10-bridal-1.jpg` },
];

const US_SEARCH_SHAPES = [
  { name: "Round", slug: "round" },
  { name: "Oval", slug: "oval" },
  { name: "Emerald", slug: "emerald" },
  { name: "Radiant", slug: "radiant" },
  { name: "Cushion", slug: "cushion" },
  { name: "Pear", slug: "pear" },
  { name: "Marquise", slug: "marquise" },
  { name: "Princess", slug: "princess" },
];

const US_POPULAR_QUERIES = [
  "Oval Solitaire",
  "Hidden Halo",
  "Tennis Bracelet",
  "Diamond Studs",
  "Bridal Set",
  "14K Yellow Gold",
];

const US_CORE_STYLES = SETTING_STYLES.filter((s) =>
  ["4-prong", "halo", "hidden-halo", "bezel", "cathedral", "knife-edge", "micro-pave"].includes(s.slug)
);

export default function SearchOverlay({ isOpen, onClose }) {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedTerm = useDebounce(searchTerm, 150);
  const [catalog, setCatalog] = useState([]);
  const [goldRate, setGoldRate] = useState(null);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const inputRef = useRef(null);

  // Load gold rate + active catalog when opened (cached cleanly once loaded)
  useEffect(() => {
    if (!isOpen) return;

    if (inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }

    if (catalog.length > 0) return;

    let cancelled = false;
    async function loadData() {
      setIsLoadingData(true);
      try {
        const [rateRes, productsRes] = await Promise.all([
          supabase.from("gold_rates").select("rate_999").eq("id", 1).maybeSingle(),
          supabase
            .from("products")
            .select("*")
            .eq("is_active", true)
            .order("is_featured", { ascending: false })
            .order("created_at", { ascending: false }),
        ]);

        if (!cancelled) {
          if (!rateRes.error && rateRes.data) {
            setGoldRate(rateRes.data.rate_999);
          }
          if (!productsRes.error && productsRes.data) {
            setCatalog(productsRes.data.map(mapSupabaseProduct));
          }
        }
      } catch (err) {
        console.error("Failed to load search catalog:", err);
      } finally {
        if (!cancelled) setIsLoadingData(false);
      }
    }

    loadData();
    return () => {
      cancelled = true;
    };
  }, [isOpen, catalog.length]);

  // Escape closes overlay cleanly
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Reset search term when closed
  useEffect(() => {
    if (!isOpen) {
      setSearchTerm("");
    }
  }, [isOpen]);

  // Lock background scroll while open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      if (isOpen) {
        document.body.style.overflow = "";
      }
    };
  }, [isOpen]);

  const enrichedCatalog = useMemo(() => {
    return catalog.map((p) => {
      const { price } = calculateProductPrice(p, goldRate);
      return {
        ...p,
        livePrice: price,
      };
    });
  }, [catalog, goldRate]);

  const trendingProducts = useMemo(() => {
    return enrichedCatalog.slice(0, 4);
  }, [enrichedCatalog]);

  const trimmedQuery = debouncedTerm.trim().toLowerCase();
  const isWaitingDebounce = searchTerm.trim().toLowerCase() !== trimmedQuery;

  const { matchedCategories, matchedShapes, matchedStyles, matchedProducts } = useMemo(() => {
    if (!trimmedQuery) {
      return {
        matchedCategories: [],
        matchedShapes: [],
        matchedStyles: [],
        matchedProducts: [],
      };
    }

    const tokens = trimmedQuery.split(/\s+/).filter(Boolean);

    const cats = US_SEARCH_CATEGORIES.filter((c) => {
      const hay = `${c.name} ${c.slug} ${c.keyword}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });

    const shapes = US_SEARCH_SHAPES.filter((s) =>
      tokens.every((t) => `${s.name} ${s.slug}`.toLowerCase().includes(t))
    );

    const styles = US_CORE_STYLES.filter((st) =>
      tokens.every((t) => `${st.name} ${st.slug}`.toLowerCase().includes(t))
    );

    const products = enrichedCatalog.filter((p) => {
      const colourNames = Array.isArray(p.colour_variants)
        ? p.colour_variants.map((v) => v?.colour || "").join(" ")
        : Array.isArray(p.colour_options)
        ? p.colour_options.join(" ")
        : "";
      const haystack = [
        p.name,
        p.category,
        p.setting_style,
        p.metal,
        p.metal_type,
        p.karat,
        p.stone_type,
        p.description,
        colourNames,
        Array.isArray(p.shapes) ? p.shapes.join(" ") : "",
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return tokens.every((t) => haystack.includes(t));
    });

    return {
      matchedCategories: cats.slice(0, 4),
      matchedShapes: shapes.slice(0, 4),
      matchedStyles: styles.slice(0, 4),
      matchedProducts: products.slice(0, 8),
    };
  }, [trimmedQuery, enrichedCatalog]);

  if (!isOpen) return null;

  const hasSidebarMatches =
    matchedCategories.length > 0 || matchedShapes.length > 0 || matchedStyles.length > 0;
  const hasAnyResults = hasSidebarMatches || matchedProducts.length > 0;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[100] bg-[#3A2D27]/45 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Full-Width Luxury Top Search Sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search fine jewelry"
        className="fixed top-0 left-0 w-full z-[101] bg-[#FDFCFB] border-b border-[#E8DFD8] shadow-[0_24px_60px_rgba(58,45,39,0.22)]"
      >
        {/* Top Search Bar Row */}
        <div className="border-b border-[#E8DFD8] bg-[#F5EFEB]/55">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 h-20 flex items-center gap-3 sm:gap-4">
            <Search className="w-5 h-5 text-[#9E7652] shrink-0 stroke-[1.75]" />
            <input
              ref={inputRef}
              type="text"
              autoFocus
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search solitaire rings, oval cut, tennis bracelets, 14K yellow gold..."
              className="flex-1 bg-transparent font-inter text-[15px] sm:text-[17px] text-[#3A2D27] placeholder:text-[#3A2D27]/40 focus:outline-none min-w-0"
            />

            {searchTerm ? (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  inputRef.current?.focus();
                }}
                className="px-2.5 py-1 rounded-[3px] border border-[#E8DFD8] bg-[#FDFCFB] font-inter text-[10px] uppercase tracking-[1.4px] text-[#3A2D27]/70 hover:text-[#3A2D27] hover:border-[#CFA886] transition-colors shrink-0"
              >
                Clear
              </button>
            ) : (
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-[3px] border border-[#E8DFD8] bg-[#FDFCFB] font-inter text-[10px] tracking-[1.2px] text-[#3A2D27]/45 uppercase shrink-0">
                ESC
              </span>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="p-2 text-[#3A2D27]/70 hover:text-[#3A2D27] transition-colors shrink-0"
            >
              <X className="w-5 h-5 stroke-[1.6]" />
            </button>
          </div>
        </div>

        {/* Scrollable Sheet Body */}
        <div className="max-h-[calc(100vh-80px)] overflow-y-auto">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-10">
            {isLoadingData && !trimmedQuery ? (
              <div className="py-12 flex justify-center items-center">
                <div className="w-5 h-5 border-2 border-[#CFA886]/30 border-t-[#CFA886] rounded-full animate-spin" />
              </div>
            ) : !searchTerm.trim() ? (
              /* Pre-Typing Discovery State */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left: Popular Queries & Diamond Shapes */}
                <div className="lg:col-span-4 space-y-7">
                  <div>
                    <h2 className="font-inter font-semibold text-[10px] tracking-[2px] uppercase text-[#9E7652] mb-3.5">
                      Popular Searches
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {US_POPULAR_QUERIES.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => setSearchTerm(q)}
                          className="px-3.5 py-2 rounded-full bg-[#F5EFEB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] text-[#3A2D27] transition-colors"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#E8DFD8]">
                    <h2 className="font-inter font-semibold text-[10px] tracking-[2px] uppercase text-[#9E7652] mb-3.5">
                      Shop by Diamond Shape
                    </h2>
                    <div className="grid grid-cols-2 gap-2">
                      {US_SEARCH_SHAPES.slice(0, 6).map((shape) => (
                        <Link
                          key={shape.slug}
                          href={`/shop?shape=${shape.slug}`}
                          onClick={onClose}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-[4px] bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] hover:bg-[#F5EFEB]/70 transition-colors"
                        >
                          <StoneShapeIcon
                            shapeId={shape.slug}
                            className="w-4 h-4 text-[#3A2D27] shrink-0"
                            strokeWidth={1.3}
                          />
                          <span className="font-inter text-[12px] text-[#3A2D27]">
                            {shape.name}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: 4 Trending / Featured Pieces */}
                <div className="lg:col-span-8">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-inter font-semibold text-[10px] tracking-[2px] uppercase text-[#9E7652]">
                      Trending Signatures
                    </h2>
                    <Link
                      href="/shop"
                      onClick={onClose}
                      className="inline-flex items-center gap-1 font-inter text-[11px] uppercase tracking-[1.4px] text-[#3A2D27] hover:text-[#9E7652] transition-colors"
                    >
                      Explore All Jewelry
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {trendingProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/shop/${product.slug}`}
                        onClick={onClose}
                        className="group flex flex-col bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] rounded-[4px] overflow-hidden transition-all"
                      >
                        <div className="aspect-square bg-[#F5EFEB] overflow-hidden">
                          {product.image && (
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          )}
                        </div>
                        <div className="p-3">
                          <span className="block font-inter text-[9.5px] uppercase tracking-[1.3px] text-[#9E7652]">
                            {product.category}
                          </span>
                          <p className="font-cormorant text-[16px] text-[#3A2D27] leading-snug line-clamp-1 mt-0.5">
                            {product.name}
                          </p>
                          <p className="font-inter font-medium text-[12px] text-[#3A2D27] mt-1">
                            {product.livePrice}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : isWaitingDebounce ? (
              /* Quiet transition while typing before debounce settles — never flash No Results */
              <div className="py-12 flex justify-center items-center">
                <div className="w-5 h-5 border-2 border-[#CFA886]/30 border-t-[#CFA886] rounded-full animate-spin" />
              </div>
            ) : !hasAnyResults ? (
              /* Clean Zero-Results Recovery */
              <div className="py-10 text-center max-w-lg mx-auto">
                <p className="font-cormorant text-[28px] text-[#3A2D27] font-normal">
                  No pieces matched &ldquo;{searchTerm.trim()}&rdquo;
                </p>
                <p className="font-inter font-light text-[13px] text-[#3A2D27]/70 mt-1.5 mb-6">
                  Try searching by shape (Oval, Emerald), setting (Hidden Halo, Cathedral), or metal (14K Gold). Or let our atelier craft what you have in mind.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("");
                      inputRef.current?.focus();
                    }}
                    className="px-5 py-3 border border-[#3A2D27] text-[#3A2D27] hover:bg-[#3A2D27] hover:text-[#FDFCFB] font-inter font-medium text-[11px] uppercase tracking-[1.5px] rounded-[2px] transition-colors"
                  >
                    Clear Search
                  </button>
                  <Link
                    href="/custom-order"
                    onClick={onClose}
                    className="px-5 py-3 bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[11px] uppercase tracking-[1.5px] rounded-[2px] transition-colors"
                  >
                    Start a Custom Design
                  </Link>
                </div>
              </div>
            ) : (
              /* Multi-Field Results Grid */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {hasSidebarMatches && (
                  <div className="lg:col-span-4 space-y-6">
                    {matchedCategories.length > 0 && (
                      <div>
                        <h3 className="font-inter font-semibold text-[10px] tracking-[2px] uppercase text-[#9E7652] mb-3">
                          Categories
                        </h3>
                        <div className="space-y-2">
                          {matchedCategories.map((cat) => (
                            <Link
                              key={cat.slug}
                              href={`/shop?category=${cat.slug}`}
                              onClick={onClose}
                              className="flex items-center gap-3.5 p-2 rounded-[4px] border border-[#E8DFD8] hover:border-[#CFA886] hover:bg-[#F5EFEB]/70 transition-colors"
                            >
                              <div className="w-11 h-11 rounded-[3px] bg-[#F5EFEB] overflow-hidden shrink-0">
                                <img
                                  src={cat.image}
                                  alt={cat.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="font-inter font-medium text-[13px] text-[#3A2D27] truncate">
                                  {cat.name}
                                </p>
                                <p className="font-inter font-light text-[11px] text-[#3A2D27]/60">
                                  Browse collection
                                </p>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-[#3A2D27]/40 shrink-0 mr-1" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {matchedShapes.length > 0 && (
                      <div>
                        <h3 className="font-inter font-semibold text-[10px] tracking-[2px] uppercase text-[#9E7652] mb-3">
                          Diamond Shapes
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {matchedShapes.map((shape) => (
                            <Link
                              key={shape.slug}
                              href={`/shop?shape=${shape.slug}`}
                              onClick={onClose}
                              className="inline-flex items-center gap-2 px-3 py-2 rounded-[4px] border border-[#E8DFD8] bg-[#F5EFEB]/60 hover:border-[#CFA886] font-inter text-[12px] text-[#3A2D27] transition-colors"
                            >
                              <StoneShapeIcon
                                shapeId={shape.slug}
                                className="w-4 h-4 text-[#3A2D27]"
                                strokeWidth={1.3}
                              />
                              <span>{shape.name} Cut</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {matchedStyles.length > 0 && (
                      <div>
                        <h3 className="font-inter font-semibold text-[10px] tracking-[2px] uppercase text-[#9E7652] mb-3">
                          Setting Styles
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {matchedStyles.map((st) => (
                            <Link
                              key={st.slug}
                              href={`/shop?setting_style=${st.slug}`}
                              onClick={onClose}
                              className="px-3 py-1.5 rounded-full border border-[#E8DFD8] bg-[#FDFCFB] hover:border-[#CFA886] font-inter text-[11px] text-[#3A2D27] transition-colors"
                            >
                              {st.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className={hasSidebarMatches ? "lg:col-span-8" : "lg:col-span-12"}>
                  <div className="flex items-center justify-between mb-3.5">
                    <h3 className="font-inter font-semibold text-[10px] tracking-[2px] uppercase text-[#9E7652]">
                      Matching Pieces ({matchedProducts.length})
                    </h3>
                    <Link
                      href="/shop"
                      onClick={onClose}
                      className="inline-flex items-center gap-1 font-inter text-[11px] uppercase tracking-[1.4px] text-[#3A2D27] hover:text-[#9E7652]"
                    >
                      View All Shop
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {matchedProducts.length > 0 ? (
                    <div
                      className={`grid gap-4 ${
                        hasSidebarMatches
                          ? "grid-cols-1 sm:grid-cols-2"
                          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                      }`}
                    >
                      {matchedProducts.map((product) => (
                        <Link
                          key={product.id}
                          href={`/shop/${product.slug}`}
                          onClick={onClose}
                          className="group flex items-center gap-4 p-3 rounded-[6px] border border-[#E8DFD8] bg-[#FDFCFB] hover:border-[#CFA886] hover:bg-[#F5EFEB]/55 transition-all"
                        >
                          <div className="w-[72px] h-[72px] rounded-[4px] bg-[#F5EFEB] shrink-0 overflow-hidden">
                            {product.image && (
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="block font-inter text-[9.5px] uppercase tracking-[1.4px] text-[#9E7652]">
                              {product.category}
                            </span>
                            <h4 className="font-cormorant text-[18px] text-[#3A2D27] leading-snug line-clamp-1 group-hover:text-[#9E7652] transition-colors">
                              {product.name}
                            </h4>
                            <p className="font-inter font-semibold text-[13px] text-[#3A2D27] mt-1">
                              {product.livePrice}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="font-inter font-light text-[13px] text-[#3A2D27]/70 py-4">
                      Select one of the matching categories or cuts on the left to browse all styles.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
