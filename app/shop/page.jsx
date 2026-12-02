"use client";

import { useState, useEffect, useRef, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/shop/ProductCard";
import { SlidersHorizontal, X, ChevronDown, RotateCcw, Check } from "lucide-react";

import { supabase, mapSupabaseProduct } from "@/lib/supabase";
import { calculateProductPrice } from "@/lib/priceUtils";
import { SETTING_STYLES, DIAMOND_SHAPES } from "@/lib/constants";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";

export const dynamic = "force-dynamic";

const CATEGORY_ORDER = [
  "All",
  "Rings",
  "Sets",
  "Earrings",
  "Necklaces",
  "Pendants",
  "Bracelets",
  "Bangles",
  "Chains",
];

const METAL_FINISH_OPTIONS = [
  { label: "All", swatch: null },
  { label: "White Gold", swatch: "#E5E7EB" },
  { label: "Yellow Gold", swatch: "#E6CA97" },
  { label: "Rose Gold", swatch: "#E8B4A8" },
  { label: "Platinum", swatch: "#D1D5DB" },
];

const KARAT_OPTIONS = ["All", "14K", "18K", "10K", "Platinum"];
const SORT_OPTIONS = ["Featured", "Price: Low to High", "Price: High to Low", "Newest"];

const CATEGORY_COPY = {
  All: {
    title: "Fine Lab-Grown Diamond Jewelry",
    subtitle:
      "Ethically grown, IGI & GIA certified diamonds handcrafted in solid 14K, 18K Gold & Platinum.",
  },
  Rings: {
    title: "Engagement Rings & Fine Bands",
    subtitle: "Solitaires, hidden halos, and stackable diamond bands sized to your exact US fit.",
  },
  Earrings: {
    title: "Diamond Studs & Drops",
    subtitle: "Matched DEF-color lab-grown diamonds crafted for effortless everyday brilliance.",
  },
  Necklaces: {
    title: "Diamond Necklaces",
    subtitle: "Minimalist solitaire chains and signature silhouettes built to layer or shine solo.",
  },
  Pendants: {
    title: "Lab Diamond Pendants",
    subtitle: "Timeless solitaire and three-stone pendant drops on solid gold cable chains.",
  },
  Bracelets: {
    title: "Diamond Tennis Bracelets",
    subtitle: "Articulated four-prong settings designed for continuous light return and fluid drape.",
  },
  Bangles: {
    title: "Hinged Diamond Bangles",
    subtitle: "Sculpted comfort-fit oval bangles finished with French micro-pavé brilliance.",
  },
  Sets: {
    title: "Matched Bridal Ring Sets",
    subtitle: "Flush-fitting engagement rings and wedding bands designed in perfect harmony.",
  },
};

function SkeletonCard() {
  return (
    <div className="bg-[#FDFCFB] border border-[#E8DFD8]/70 flex flex-col overflow-hidden h-full">
      <div className="aspect-square w-full bg-[#F5EFEB] animate-pulse" />
      <div className="p-3.5 sm:p-5 lg:p-6 flex flex-col flex-grow space-y-3">
        <div className="h-[10px] w-16 bg-[#F5EFEB] animate-pulse rounded" />
        <div className="h-5 w-5/6 bg-[#F5EFEB] animate-pulse rounded" />
        <div className="flex gap-1.5 pt-1">
          <div className="w-4 h-4 rounded-full bg-[#F5EFEB] animate-pulse" />
          <div className="w-4 h-4 rounded-full bg-[#F5EFEB] animate-pulse" />
          <div className="w-4 h-4 rounded-full bg-[#F5EFEB] animate-pulse" />
        </div>
        <div className="mt-auto pt-2">
          <div className="h-[18px] w-20 bg-[#F5EFEB] animate-pulse rounded" />
        </div>
      </div>
    </div>
  );
}

function FilterAccordion({ title, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="py-5 border-b border-[#E8DFD8]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between text-left group"
      >
        <span className="font-inter font-semibold text-[11px] tracking-[1.6px] uppercase text-[#3A2D27] group-hover:text-[#CFA886] transition-colors">
          {title}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#3A2D27]/60 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
}

function ShopInner() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const categoryParam = searchParams.get("category");
  const metalParam = searchParams.get("metal");
  const karatParam = searchParams.get("karat");
  const collectionParam = searchParams.get("collection");
  const settingStyleParam = searchParams.get("setting_style");
  const shapeParam = searchParams.get("shape");

  const [products, setProducts] = useState([]);
  const [collections, setCollections] = useState([]);
  const [rate999, setRate999] = useState(null);
  const [dbLoading, setDbLoading] = useState(true);
  const [filterLoading, setFilterLoading] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCollectionId, setSelectedCollectionId] = useState(null);
  const [priceRange, setPriceRange] = useState(10000);
  const [selectedMetal, setSelectedMetal] = useState("All");
  const [selectedKarat, setSelectedKarat] = useState("All");
  const [selectedSettingStyle, setSelectedSettingStyle] = useState("All");
  const [selectedShape, setSelectedShape] = useState("All");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("Featured");
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const isFirstMount = useRef(true);

  // Sync URL query params cleanly (including resetting when navigating back to clean /shop)
  useEffect(() => {
    if (categoryParam) {
      const matchedCat = CATEGORY_ORDER.find(
        (c) => c.toLowerCase() === categoryParam.toLowerCase()
      );
      setSelectedCategory(matchedCat || categoryParam);
    } else {
      setSelectedCategory("All");
    }

    if (metalParam) {
      const normalized = metalParam.toLowerCase().replace(/[-_]/g, " ");
      const matchedMetal = METAL_FINISH_OPTIONS.find(
        (m) => m.label.toLowerCase() === normalized
      );
      setSelectedMetal(matchedMetal ? matchedMetal.label : "All");
    } else {
      setSelectedMetal("All");
    }

    if (karatParam) {
      const matchedKarat = KARAT_OPTIONS.find(
        (k) => k.toLowerCase() === karatParam.toLowerCase()
      );
      setSelectedKarat(matchedKarat || "All");
    } else {
      setSelectedKarat("All");
    }

    if (settingStyleParam) {
      const matchedStyle = SETTING_STYLES.find(
        (s) =>
          s.slug.toLowerCase() === settingStyleParam.toLowerCase() ||
          s.name.toLowerCase() === settingStyleParam.toLowerCase()
      );
      setSelectedSettingStyle(matchedStyle ? matchedStyle.name : "All");
    } else {
      setSelectedSettingStyle("All");
    }

    if (shapeParam) {
      const matchedShape = DIAMOND_SHAPES.find(
        (s) =>
          s.slug.toLowerCase() === shapeParam.toLowerCase() ||
          s.name.toLowerCase() === shapeParam.toLowerCase()
      );
      setSelectedShape(matchedShape ? matchedShape.name : "All");
    } else {
      setSelectedShape("All");
    }
  }, [categoryParam, metalParam, karatParam, settingStyleParam, shapeParam]);

  // Fetch products, collections, and live gold rate concurrently
  useEffect(() => {
    async function fetchCatalogData() {
      try {
        const [productsRes, collectionsRes, rateRes] = await Promise.all([
          supabase.from("products").select("*").eq("is_active", true),
          supabase.from("collections").select("id, name, slug").order("name", { ascending: true }),
          supabase.from("gold_rates").select("rate_999").eq("id", 1).maybeSingle(),
        ]);

        if (!rateRes.error && rateRes.data) {
          setRate999(rateRes.data.rate_999);
        }
        if (!collectionsRes.error && collectionsRes.data) {
          setCollections(collectionsRes.data);
        }
        if (!productsRes.error && productsRes.data) {
          setProducts(productsRes.data.map(mapSupabaseProduct));
        }
      } catch (err) {
        console.error("Unexpected error loading shop catalog:", err);
      } finally {
        setDbLoading(false);
      }
    }
    fetchCatalogData();
  }, []);

  // Resolve collection slug from URL once collections load
  useEffect(() => {
    if (!collectionParam) {
      setSelectedCollectionId(null);
      return;
    }
    const found = collections.find((c) => c.slug === collectionParam);
    setSelectedCollectionId(found ? found.id : null);
  }, [collectionParam, collections]);

  // Subtle transition skeleton when toggling filters
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    setFilterLoading(true);
    const timer = setTimeout(() => setFilterLoading(false), 260);
    return () => clearTimeout(timer);
  }, [
    selectedCategory,
    selectedMetal,
    selectedKarat,
    selectedSettingStyle,
    selectedShape,
    selectedCollectionId,
    inStockOnly,
    sortBy,
  ]);

  // Drawer body lock & Escape key support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isFilterDrawerOpen) {
        setIsFilterDrawerOpen(false);
      }
    };
    if (isFilterDrawerOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isFilterDrawerOpen]);

  const isLoading = dbLoading || filterLoading;

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSelectedCollectionId(null);
    setPriceRange(10000);
    setSelectedMetal("All");
    setSelectedKarat("All");
    setSelectedSettingStyle("All");
    setSelectedShape("All");
    setInStockOnly(false);
    setSortBy("Featured");
    if (searchParams.toString()) {
      router.replace("/shop", { scroll: false });
    }
  };

  // Dynamic active option lists from catalog
  const availableCategories = useMemo(() => {
    const activeSet = new Set(
      products.map((p) => p.category?.toLowerCase()).filter(Boolean)
    );
    return CATEGORY_ORDER.filter(
      (cat) => cat === "All" || activeSet.has(cat.toLowerCase())
    );
  }, [products]);

  const availableSettingStyles = useMemo(() => {
    const activeSet = new Set(
      products.map((p) => p.setting_style).filter(Boolean)
    );
    return SETTING_STYLES.filter(
      (style) => activeSet.has(style.name) || activeSet.has(style.slug)
    );
  }, [products]);

  const availableDiamondShapes = useMemo(() => {
    const shapeSet = new Set();
    products.forEach((p) => {
      if (Array.isArray(p.colour_variants)) {
        p.colour_variants.forEach((v) => {
          if (Array.isArray(v.shapes)) {
            v.shapes.forEach((s) => {
              if (s.shape_id) shapeSet.add(s.shape_id.toLowerCase().trim());
            });
          }
        });
      }
    });
    return DIAMOND_SHAPES.filter((s) => shapeSet.has(s.slug.toLowerCase()));
  }, [products]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    let result = products.map((p) => {
      const { priceVal, price, hasLivePrice } = calculateProductPrice(p, rate999);
      return {
        ...p,
        priceVal,
        price,
        hasLivePrice,
      };
    });

    if (selectedCollectionId) {
      result = result.filter(
        (p) => Array.isArray(p.collection_ids) && p.collection_ids.includes(selectedCollectionId)
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter(
        (p) => p.category && p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (selectedSettingStyle !== "All") {
      result = result.filter(
        (p) =>
          p.setting_style &&
          p.setting_style.toLowerCase() === selectedSettingStyle.toLowerCase()
      );
    }

    if (selectedShape !== "All") {
      const matchedShape = DIAMOND_SHAPES.find(
        (ds) => ds.name.toLowerCase() === selectedShape.toLowerCase()
      );
      const targetSlug = matchedShape ? matchedShape.slug.toLowerCase() : selectedShape.toLowerCase();
      result = result.filter(
        (p) =>
          Array.isArray(p.colour_variants) &&
          p.colour_variants.some(
            (v) =>
              Array.isArray(v.shapes) &&
              v.shapes.some((s) => s.shape_id?.toLowerCase().trim() === targetSlug)
          )
      );
    }

    if (priceRange < 10000) {
      result = result.filter((p) => p.priceVal <= priceRange);
    }

    if (selectedMetal !== "All") {
      const target = selectedMetal.toLowerCase();
      result = result.filter((p) => {
        const variantColors = Array.isArray(p.colour_variants)
          ? p.colour_variants.map((v) => String(v.colour || "").toLowerCase())
          : [];
        const optionColors = Array.isArray(p.colour_options)
          ? p.colour_options.map((c) => String(c || "").toLowerCase())
          : [];
        const allKarats = [
          String(p.karat || "").toLowerCase(),
          ...(Array.isArray(p.available_karats)
            ? p.available_karats.map((k) => String(k || "").toLowerCase())
            : []),
        ];
        const baseMetal = String(p.metalType || p.metal_type || "").toLowerCase();

        if (target === "platinum") {
          return (
            baseMetal.includes("platinum") ||
            allKarats.some((k) => k.includes("platinum")) ||
            variantColors.some((c) => c.includes("platinum"))
          );
        }
        return (
          variantColors.some((c) => c.includes(target)) ||
          optionColors.some((c) => c.includes(target)) ||
          baseMetal === target
        );
      });
    }

    if (selectedKarat !== "All") {
      const targetKarat = selectedKarat.toLowerCase();
      result = result.filter((p) => {
        const primary = String(p.karat || "").toLowerCase();
        const avail = Array.isArray(p.available_karats)
          ? p.available_karats.map((k) => String(k || "").toLowerCase())
          : [];
        return primary === targetKarat || avail.includes(targetKarat);
      });
    }

    if (inStockOnly) {
      result = result.filter((p) => (p.stock_quantity ?? p.stock ?? 0) > 0);
    }

    // Accurate sorting
    if (sortBy === "Price: Low to High") {
      result.sort((a, b) => (a.priceVal || 0) - (b.priceVal || 0));
    } else if (sortBy === "Price: High to Low") {
      result.sort((a, b) => (b.priceVal || 0) - (a.priceVal || 0));
    } else if (sortBy === "Newest") {
      result.sort(
        (a, b) =>
          new Date(b.created_at || b.dateAdded || 0).getTime() -
          new Date(a.created_at || a.dateAdded || 0).getTime()
      );
    } else {
      // Featured first, then newest
      result.sort((a, b) => {
        const featDiff = (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0);
        if (featDiff !== 0) return featDiff;
        return (
          new Date(b.created_at || b.dateAdded || 0).getTime() -
          new Date(a.created_at || a.dateAdded || 0).getTime()
        );
      });
    }

    return result;
  }, [
    products,
    selectedCategory,
    selectedCollectionId,
    priceRange,
    selectedMetal,
    selectedKarat,
    selectedSettingStyle,
    selectedShape,
    inStockOnly,
    sortBy,
    rate999,
  ]);

  const activeCollectionObj = useMemo(
    () => collections.find((c) => c.id === selectedCollectionId) || null,
    [collections, selectedCollectionId]
  );

  // Active removable filter chips
  const activeChips = useMemo(() => {
    const chips = [];
    if (selectedCategory !== "All") {
      chips.push({
        key: "category",
        label: selectedCategory,
        onClear: () => setSelectedCategory("All"),
      });
    }
    if (activeCollectionObj) {
      chips.push({
        key: "collection",
        label: activeCollectionObj.name,
        onClear: () => setSelectedCollectionId(null),
      });
    }
    if (selectedMetal !== "All") {
      chips.push({
        key: "metal",
        label: selectedMetal,
        onClear: () => setSelectedMetal("All"),
      });
    }
    if (selectedKarat !== "All") {
      chips.push({
        key: "karat",
        label: selectedKarat,
        onClear: () => setSelectedKarat("All"),
      });
    }
    if (selectedSettingStyle !== "All") {
      chips.push({
        key: "style",
        label: `${selectedSettingStyle} Setting`,
        onClear: () => setSelectedSettingStyle("All"),
      });
    }
    if (selectedShape !== "All") {
      chips.push({
        key: "shape",
        label: `${selectedShape} Cut`,
        onClear: () => setSelectedShape("All"),
      });
    }
    if (priceRange < 10000) {
      chips.push({
        key: "price",
        label: `Under $${priceRange.toLocaleString("en-US")}`,
        onClear: () => setPriceRange(10000),
      });
    }
    if (inStockOnly) {
      chips.push({
        key: "stock",
        label: "Ready to Ship",
        onClear: () => setInStockOnly(false),
      });
    }
    return chips;
  }, [
    selectedCategory,
    activeCollectionObj,
    selectedMetal,
    selectedKarat,
    selectedSettingStyle,
    selectedShape,
    priceRange,
    inStockOnly,
  ]);

  // Dynamic Header Title & Subtitle
  const headerInfo = useMemo(() => {
    if (activeCollectionObj) {
      return {
        breadcrumb: activeCollectionObj.name,
        title: activeCollectionObj.name,
        subtitle:
          "Curated lab-grown diamond jewelry crafted in solid gold & platinum with complimentary US insured shipping.",
      };
    }
    const catEntry = CATEGORY_COPY[selectedCategory];
    if (catEntry && selectedCategory !== "All") {
      return {
        breadcrumb: selectedCategory,
        title: catEntry.title,
        subtitle: catEntry.subtitle,
      };
    }
    return {
      breadcrumb: "All Jewelry",
      title: CATEGORY_COPY.All.title,
      subtitle: CATEGORY_COPY.All.subtitle,
    };
  }, [activeCollectionObj, selectedCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#3A2D27]">
      <Navbar />

      <main className="flex-grow w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16 pt-6 sm:pt-8 lg:pt-10 pb-16 sm:pb-24">
        {/* Subtle Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center justify-center sm:justify-start gap-2 text-[11px] font-inter uppercase tracking-[1.5px] text-[#3A2D27]/55 mb-5 sm:mb-6"
        >
          <Link href="/" className="hover:text-[#CFA886] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" onClick={handleResetFilters} className="hover:text-[#CFA886] transition-colors">
            Shop
          </Link>
          {headerInfo.breadcrumb !== "All Jewelry" && (
            <>
              <span>/</span>
              <span className="text-[#3A2D27] font-medium">{headerInfo.breadcrumb}</span>
            </>
          )}
        </nav>

        {/* Compact Editorial Header (keeps first product row visible on laptops) */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <h1 className="font-cormorant font-normal text-[34px] sm:text-[42px] lg:text-[46px] text-[#3A2D27] leading-tight tracking-wide">
            {headerInfo.title}
          </h1>
          <p className="font-inter font-light text-[13.5px] sm:text-[15px] text-[#3A2D27]/70 mt-2 leading-relaxed">
            {headerInfo.subtitle}
          </p>
        </div>

        {/* Horizontal Quick Category Pill Strip */}
        <div className="-mx-4 px-4 sm:mx-0 sm:px-0 mb-5 sm:mb-6 overflow-x-auto no-scrollbar">
          <div className="flex items-center sm:justify-center gap-2 min-w-max pb-1">
            {availableCategories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full font-inter text-[11px] tracking-[1.4px] uppercase transition-all duration-200 whitespace-nowrap border ${
                    isSelected
                      ? "bg-[#3A2D27] text-[#FDFCFB] border-[#3A2D27] font-medium shadow-xs"
                      : "bg-white text-[#3A2D27]/80 border-[#E8DFD8] hover:border-[#CFA886] hover:text-[#3A2D27]"
                  }`}
                >
                  {cat === "All" ? "All Jewelry" : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Option A Top Utility Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3.5 px-4 sm:px-5 bg-[#F5EFEB]/75 border border-[#E8DFD8] rounded-sm mb-5 sm:mb-7">
          {/* Left: Filter Drawer Button + Ready to Ship Quick Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsFilterDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#FDFCFB] border border-[#3A2D27]/25 hover:border-[#3A2D27] text-[#3A2D27] rounded-sm font-inter font-medium text-[11px] tracking-[1.5px] uppercase transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 stroke-[1.6]" />
              <span>Filters</span>
              {activeChips.length > 0 && (
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#CFA886] text-[#211814] text-[10px] font-semibold">
                  {activeChips.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setInStockOnly((prev) => !prev)}
              className={`hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm font-inter text-[11px] tracking-[1.2px] uppercase border transition-colors ${
                inStockOnly
                  ? "bg-[#3A2D27] text-[#FDFCFB] border-[#3A2D27]"
                  : "bg-[#FDFCFB] text-[#3A2D27]/75 border-[#E8DFD8] hover:border-[#CFA886]"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  inStockOnly ? "bg-[#CFA886]" : "bg-[#16A34A]"
                }`}
              />
              <span>Ready to Ship</span>
            </button>
          </div>

          {/* Right: Piece Count + Sort Selector */}
          <div className="flex items-center gap-3 sm:gap-5 ml-auto">
            <span className="hidden sm:inline font-inter text-[12px] text-[#3A2D27]/70">
              {isLoading
                ? "Updating..."
                : `Showing ${filteredProducts.length} ${
                    filteredProducts.length === 1 ? "Piece" : "Pieces"
                  }`}
            </span>

            <div className="relative">
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#FDFCFB] border border-[#3A2D27]/20 hover:border-[#3A2D27] text-[#3A2D27] pl-3 pr-8 py-2 text-[11px] font-inter font-medium tracking-[1px] uppercase rounded-sm focus:outline-none focus:border-[#CFA886] appearance-none cursor-pointer"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    Sort: {opt}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#3A2D27]/70 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        {/* Mobile Piece Count + Active Filter Chips Row */}
        {(activeChips.length > 0 || !isLoading) && (
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-6">
            <div className="flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onClear}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5EFEB] border border-[#CFA886]/50 text-[#3A2D27] font-inter text-[11px] hover:bg-[#E8DFD8] transition-colors"
                >
                  <span>{chip.label}</span>
                  <X className="w-3 h-3 text-[#3A2D27]/70" />
                </button>
              ))}
              {activeChips.length > 1 && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 px-2.5 py-1 font-inter text-[11px] uppercase tracking-wider text-[#3A2D27]/65 hover:text-[#CFA886] transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Clear All</span>
                </button>
              )}
            </div>

            <span className="sm:hidden font-inter text-[11.5px] text-[#3A2D27]/65 ml-auto">
              {isLoading
                ? "..."
                : `${filteredProducts.length} ${
                    filteredProducts.length === 1 ? "Piece" : "Pieces"
                  }`}
            </span>
          </div>
        )}

        {/* Full-Width Responsive Product Grid (2-col phone -> 3-col tablet/small laptop -> 4-col 1280+ & 1920x1280) */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-3.5 gap-y-6 sm:gap-x-5 sm:gap-y-8 xl:gap-x-7 xl:gap-y-10">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-3.5 gap-y-6 sm:gap-x-5 sm:gap-y-8 xl:gap-x-7 xl:gap-y-10">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} rate_999={rate999} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center px-6 bg-[#F5EFEB]/70 rounded-sm border border-[#E8DFD8]">
            <div className="w-14 h-14 rounded-full bg-[#FDFCFB] border border-[#E8DFD8] flex items-center justify-center mb-5 text-[#CFA886]">
              <RotateCcw className="w-5 h-5 stroke-[1.5]" />
            </div>
            <h2 className="font-cormorant font-normal text-[28px] sm:text-[32px] text-[#3A2D27] mb-2">
              No Matching Pieces Found
            </h2>
            <p className="font-inter font-light text-[14px] text-[#3A2D27]/70 max-w-md mb-7 leading-relaxed">
              No lab-grown diamond pieces matched every selected filter. Reset your filters to explore the full collection.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-7 py-3.5 bg-[#3A2D27] text-[#FDFCFB] font-inter font-medium text-[11px] tracking-[2px] uppercase hover:bg-[#CFA886] hover:text-[#211814] transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </main>

      <Footer />

      {/* Universal Slide-Out Filter Drawer (Mobile, Laptop & 1920px Desktop) */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => setIsFilterDrawerOpen(false)}
            className="fixed inset-0 bg-[#3A2D27]/45 backdrop-blur-xs transition-opacity"
            aria-hidden="true"
          />

          <aside
            className="relative z-10 w-[88vw] max-w-[400px] h-dvh bg-[#FDFCFB] border-r border-[#E8DFD8] shadow-2xl flex flex-col justify-between"
            aria-label="Filter jewelry"
          >
            {/* Drawer Header */}
            <div className="px-6 py-5 border-b border-[#E8DFD8] flex items-center justify-between bg-[#FDFCFB]">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="w-4 h-4 text-[#CFA886]" />
                <h2 className="font-serif text-[22px] text-[#3A2D27] font-normal">
                  Refine Selection
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsFilterDrawerOpen(false)}
                className="p-1.5 text-[#3A2D27]/70 hover:text-[#3A2D27] transition-colors"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Filters */}
            <div className="flex-1 overflow-y-auto px-6 custom-scrollbar">
              {/* Availability */}
              <div className="py-5 border-b border-[#E8DFD8] flex items-center justify-between">
                <div>
                  <span className="font-inter font-semibold text-[11px] tracking-[1.6px] uppercase text-[#3A2D27] block">
                    Ready to Ship Only
                  </span>
                  <span className="font-inter text-[11px] text-[#3A2D27]/60">
                    Hide out-of-stock pieces
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={inStockOnly}
                  onClick={() => setInStockOnly((prev) => !prev)}
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                    inStockOnly ? "bg-[#3A2D27]" : "bg-[#E8DFD8]"
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      inStockOnly ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* Categories */}
              <FilterAccordion title="Category">
                <div className="flex flex-wrap gap-2">
                  {availableCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-2 rounded-full text-[11px] tracking-wider uppercase font-inter border transition-all ${
                        selectedCategory === cat
                          ? "bg-[#3A2D27] text-[#FDFCFB] border-[#3A2D27] font-medium"
                          : "bg-white text-[#3A2D27] border-[#E8DFD8] hover:border-[#CFA886]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </FilterAccordion>

              {/* Collections */}
              {collections.length > 0 && (
                <FilterAccordion title="Curated Collection">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCollectionId(null)}
                      className={`px-3.5 py-2 rounded-full text-[11px] tracking-wider uppercase font-inter border transition-all ${
                        !selectedCollectionId
                          ? "bg-[#3A2D27] text-[#FDFCFB] border-[#3A2D27] font-medium"
                          : "bg-white text-[#3A2D27] border-[#E8DFD8] hover:border-[#CFA886]"
                      }`}
                    >
                      All
                    </button>
                    {collections.map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => setSelectedCollectionId(col.id)}
                        className={`px-3.5 py-2 rounded-full text-[11px] tracking-wider uppercase font-inter border transition-all ${
                          selectedCollectionId === col.id
                            ? "bg-[#3A2D27] text-[#FDFCFB] border-[#3A2D27] font-medium"
                            : "bg-white text-[#3A2D27] border-[#E8DFD8] hover:border-[#CFA886]"
                        }`}
                      >
                        {col.name}
                      </button>
                    ))}
                  </div>
                </FilterAccordion>
              )}

              {/* Metal Finish */}
              <FilterAccordion title="Metal Finish">
                <div className="flex flex-wrap gap-2">
                  {METAL_FINISH_OPTIONS.map((metal) => {
                    const active = selectedMetal === metal.label;
                    return (
                      <button
                        key={metal.label}
                        type="button"
                        onClick={() => setSelectedMetal(metal.label)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[11px] tracking-wider uppercase font-inter border transition-all ${
                          active
                            ? "bg-[#3A2D27] text-[#FDFCFB] border-[#3A2D27] font-medium"
                            : "bg-white text-[#3A2D27] border-[#E8DFD8] hover:border-[#CFA886]"
                        }`}
                      >
                        {metal.swatch && (
                          <span
                            className="w-3 h-3 rounded-full border border-black/15"
                            style={{ backgroundColor: metal.swatch }}
                          />
                        )}
                        <span>{metal.label}</span>
                      </button>
                    );
                  })}
                </div>
              </FilterAccordion>

              {/* Karat / Purity */}
              <FilterAccordion title="Metal Purity" defaultOpen={false}>
                <div className="flex flex-wrap gap-2">
                  {KARAT_OPTIONS.map((krt) => (
                    <button
                      key={krt}
                      type="button"
                      onClick={() => setSelectedKarat(krt)}
                      className={`px-3.5 py-2 rounded-full text-[11px] tracking-wider uppercase font-inter border transition-all ${
                        selectedKarat === krt
                          ? "bg-[#3A2D27] text-[#FDFCFB] border-[#3A2D27] font-medium"
                          : "bg-white text-[#3A2D27] border-[#E8DFD8] hover:border-[#CFA886]"
                      }`}
                    >
                      {krt}
                    </button>
                  ))}
                </div>
              </FilterAccordion>

              {/* Price Budget */}
              <FilterAccordion title="Max Budget (USD)">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-inter text-[12px] text-[#3A2D27]/70">Up to</span>
                    <span className="font-inter font-semibold text-[14px] text-[#3A2D27]">
                      {priceRange >= 10000
                        ? "$10,000+"
                        : `$${priceRange.toLocaleString("en-US")}`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="300"
                    max="10000"
                    step="100"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-[#CFA886] bg-[#F5EFEB] h-1.5 rounded-lg cursor-pointer"
                  />
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[1000, 2000, 3000, 10000].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setPriceRange(val)}
                        className={`px-2.5 py-1 rounded-sm text-[10.5px] font-inter border transition-colors ${
                          priceRange === val
                            ? "bg-[#F5EFEB] border-[#3A2D27] text-[#3A2D27] font-medium"
                            : "bg-white border-[#E8DFD8] text-[#3A2D27]/75 hover:border-[#CFA886]"
                        }`}
                      >
                        {val === 10000 ? "All Budgets" : `Under $${val.toLocaleString("en-US")}`}
                      </button>
                    ))}
                  </div>
                </div>
              </FilterAccordion>

              {/* Diamond Shape */}
              {availableDiamondShapes.length > 0 && (
                <FilterAccordion title="Diamond Cut">
                  <div className="grid grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedShape("All")}
                      className={`h-14 rounded-sm border flex flex-col items-center justify-center font-inter text-[10px] uppercase tracking-wider transition-all ${
                        selectedShape === "All"
                          ? "border-[#3A2D27] bg-[#F5EFEB] text-[#3A2D27] font-semibold"
                          : "border-[#E8DFD8] bg-white text-[#3A2D27]/75 hover:border-[#CFA886]"
                      }`}
                    >
                      All Cuts
                    </button>
                    {availableDiamondShapes.map((shape) => {
                      const active = selectedShape === shape.name;
                      return (
                        <button
                          key={shape.slug}
                          type="button"
                          onClick={() => setSelectedShape(shape.name)}
                          className={`h-14 rounded-sm border flex flex-col items-center justify-center gap-0.5 transition-all ${
                            active
                              ? "border-[#CFA886] bg-[#F5EFEB] text-[#3A2D27]"
                              : "border-[#E8DFD8] bg-white text-[#3A2D27]/75 hover:border-[#CFA886]"
                          }`}
                        >
                          <StoneShapeIcon
                            shapeId={shape.slug}
                            className="w-6 h-6"
                            strokeWidth={active ? 1.05 : 0.75}
                          />
                          <span className="font-inter text-[9.5px] tracking-wide">
                            {shape.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </FilterAccordion>
              )}

              {/* Setting Style */}
              {availableSettingStyles.length > 0 && (
                <FilterAccordion title="Setting Style" defaultOpen={false}>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedSettingStyle("All")}
                      className={`px-3.5 py-2 rounded-full text-[11px] tracking-wider uppercase font-inter border transition-all ${
                        selectedSettingStyle === "All"
                          ? "bg-[#3A2D27] text-[#FDFCFB] border-[#3A2D27] font-medium"
                          : "bg-white text-[#3A2D27] border-[#E8DFD8] hover:border-[#CFA886]"
                      }`}
                    >
                      All
                    </button>
                    {availableSettingStyles.map((style) => (
                      <button
                        key={style.slug}
                        type="button"
                        onClick={() => setSelectedSettingStyle(style.name)}
                        className={`px-3.5 py-2 rounded-full text-[11px] tracking-wider uppercase font-inter border transition-all ${
                          selectedSettingStyle === style.name
                            ? "bg-[#3A2D27] text-[#FDFCFB] border-[#3A2D27] font-medium"
                            : "bg-white text-[#3A2D27] border-[#E8DFD8] hover:border-[#CFA886]"
                        }`}
                      >
                        {style.name}
                      </button>
                    ))}
                  </div>
                </FilterAccordion>
              )}
            </div>

            {/* Sticky Bottom Drawer Actions */}
            <div className="p-5 border-t border-[#E8DFD8] bg-[#F5EFEB]/70 flex gap-3">
              <button
                type="button"
                onClick={handleResetFilters}
                className="w-2/5 h-11 bg-white border border-[#3A2D27]/30 text-[#3A2D27] font-inter font-medium text-[11px] tracking-[1.6px] uppercase hover:border-[#3A2D27] transition-colors"
              >
                Reset All
              </button>
              <button
                type="button"
                onClick={() => setIsFilterDrawerOpen(false)}
                className="w-3/5 h-11 bg-[#3A2D27] text-[#FDFCFB] font-inter font-medium text-[11px] tracking-[1.6px] uppercase flex items-center justify-center gap-1.5 hover:bg-[#CFA886] hover:text-[#211814] transition-colors"
              >
                <Check className="w-3.5 h-3.5" />
                <span>View {filteredProducts.length} Pieces</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ShopInner />
    </Suspense>
  );
}
