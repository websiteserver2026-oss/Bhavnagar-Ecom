"use client";

import { useState, useEffect, useRef, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/shop/ProductCard";
import {
  SlidersHorizontal,
  X,
  ChevronDown,
  RotateCcw,
  Check,
  Tag,
  ArrowRight,
  Compass,
  Ruler,
  LayoutGrid,
  Grid3x3,
  ChevronRight,
} from "lucide-react";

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
  { label: "All", shortLabel: "All", swatch: null },
  { label: "White Gold", shortLabel: "White", swatch: "#E5E7EB" },
  { label: "Yellow Gold", shortLabel: "Yellow", swatch: "#E6CA97" },
  { label: "Rose Gold", shortLabel: "Rose", swatch: "#E8B4A8" },
  { label: "Platinum", shortLabel: "Platinum", swatch: "#D1D5DB" },
];

const KARAT_OPTIONS = ["All", "14K", "18K", "10K", "Platinum"];
const SORT_OPTIONS = [
  "Featured",
  "Price: Low to High",
  "Price: High to Low",
  "Highest Discount",
  "Newest",
];

const CATEGORY_COPY = {
  All: {
    title: "Fine Lab-Grown Diamond Jewelry",
    subtitle:
      "Ethically grown, IGI & GIA certified diamonds handcrafted in solid 14K, 18K recycled gold and 950 platinum.",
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

function getSafeCollectionName(rawName) {
  const name = String(rawName || "").trim();
  if (!name) return "Curated Edit";
  if (/promise/i.test(name)) return "Curated Gifting Edit";
  return name;
}

function SkeletonCard() {
  return (
    <div className="bg-[#FDFCFB] border border-[#E2D6C8] flex flex-col overflow-hidden h-full">
      <div className="aspect-square w-full bg-[#EFE8DF] animate-pulse" />
      <div className="p-3.5 sm:p-5 lg:p-6 flex flex-col flex-grow space-y-3">
        <div className="h-[10px] w-16 bg-[#EFE8DF] animate-pulse" />
        <div className="h-5 w-5/6 bg-[#EFE8DF] animate-pulse" />
        <div className="flex gap-1.5 pt-1">
          <div className="w-4 h-4 rounded-full bg-[#EFE8DF] animate-pulse" />
          <div className="w-4 h-4 rounded-full bg-[#EFE8DF] animate-pulse" />
          <div className="w-4 h-4 rounded-full bg-[#EFE8DF] animate-pulse" />
        </div>
        <div className="mt-auto pt-2">
          <div className="h-[18px] w-20 bg-[#EFE8DF] animate-pulse" />
        </div>
      </div>
    </div>
  );
}

function FilterAccordion({ title, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="py-5 border-b border-[#E2D6C8]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between text-left group"
      >
        <span className="font-inter font-semibold text-[11px] tracking-[1.6px] uppercase text-[#161210] group-hover:text-[#182C25] transition-colors">
          {title}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#5C4E47] transition-transform duration-200 ${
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
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [sortBy, setSortBy] = useState("Featured");
  const [gridDensity, setGridDensity] = useState("4col"); // '3col' | '4col' on xl+
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const isFirstMount = useRef(true);

  useEffect(() => {
    document.title = "Shop Fine Lab-Grown Diamond Jewelry | Blush & Brilliance";
  }, []);

  // Sync URL query params cleanly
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
    let isMounted = true;
    async function fetchCatalogData() {
      try {
        const [productsRes, collectionsRes, rateRes] = await Promise.all([
          supabase.from("products").select("*").eq("is_active", true),
          supabase.from("collections").select("id, name, slug").order("name", { ascending: true }),
          supabase.from("gold_rates").select("rate_999").eq("id", 1).maybeSingle(),
        ]);

        if (!isMounted) return;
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
        if (isMounted) setDbLoading(false);
      }
    }
    fetchCatalogData();
    return () => {
      isMounted = false;
    };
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
    const timer = setTimeout(() => setFilterLoading(false), 200);
    return () => clearTimeout(timer);
  }, [
    selectedCategory,
    selectedMetal,
    selectedKarat,
    selectedSettingStyle,
    selectedShape,
    selectedCollectionId,
    inStockOnly,
    onSaleOnly,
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
    setOnSaleOnly(false);
    setSortBy("Featured");
    if (searchParams.toString()) {
      router.replace("/shop", { scroll: false });
    }
  };

  // Dynamic category counts and available options
  const categoryCounts = useMemo(() => {
    const counts = { All: products.length };
    products.forEach((p) => {
      const cat = String(p.category || "").toLowerCase().trim();
      if (!cat) return;
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [products]);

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

  const offerCount = useMemo(() => {
    return products.filter((p) => {
      const { priceVal } = calculateProductPrice(p, rate999);
      return p.comparePriceVal && p.comparePriceVal > priceVal;
    }).length;
  }, [products, rate999]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    let result = products.map((p) => {
      const { priceVal, price, hasLivePrice } = calculateProductPrice(p, rate999);
      const compareVal = Number(p.comparePriceVal) || 0;
      const discountPct =
        compareVal > priceVal && compareVal > 0
          ? Math.round(((compareVal - priceVal) / compareVal) * 100)
          : 0;
      return {
        ...p,
        priceVal,
        price,
        hasLivePrice,
        discountPct,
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

    if (onSaleOnly) {
      result = result.filter((p) => p.discountPct > 0);
    }

    if (sortBy === "Price: Low to High") {
      result.sort((a, b) => (a.priceVal || 0) - (b.priceVal || 0));
    } else if (sortBy === "Price: High to Low") {
      result.sort((a, b) => (b.priceVal || 0) - (a.priceVal || 0));
    } else if (sortBy === "Highest Discount") {
      result.sort((a, b) => b.discountPct - a.discountPct);
    } else if (sortBy === "Newest") {
      result.sort(
        (a, b) =>
          new Date(b.created_at || b.dateAdded || 0).getTime() -
          new Date(a.created_at || a.dateAdded || 0).getTime()
      );
    } else {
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
    onSaleOnly,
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
        label: getSafeCollectionName(activeCollectionObj.name),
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
    if (onSaleOnly) {
      chips.push({
        key: "sale",
        label: "Seasonal Offers",
        onClear: () => setOnSaleOnly(false),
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
    onSaleOnly,
  ]);

  // Dynamic Header Title & Subtitle
  const headerInfo = useMemo(() => {
    if (activeCollectionObj) {
      const safeName = getSafeCollectionName(activeCollectionObj.name);
      return {
        breadcrumb: safeName,
        title: safeName,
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
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#161210] overflow-x-clip">
      <Navbar />

      <main className="flex-grow min-w-0">
        {/* Option 1 Full-Width Warm Travertine Masthead */}
        <section className="w-full bg-[#EFE8DF] border-b border-[#DFD3C3] px-4 sm:px-6 lg:px-8 py-8 sm:py-11">
          <div className="w-full">
            {/* Clean Truncating Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 sm:gap-2 min-w-0 text-[10.5px] sm:text-[11px] font-inter uppercase tracking-[1.4px] text-[#5C4E47] mb-5 overflow-hidden"
            >
              <Link href="/" className="shrink-0 whitespace-nowrap hover:text-[#182C25] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3 text-[#9A744D] shrink-0" />
              <Link
                href="/shop"
                onClick={handleResetFilters}
                className="shrink-0 whitespace-nowrap hover:text-[#182C25] transition-colors"
              >
                Fine Jewelry
              </Link>
              {headerInfo.breadcrumb !== "All Jewelry" && (
                <>
                  <ChevronRight className="w-3 h-3 text-[#9A744D] shrink-0" />
                  <span className="text-[#161210] font-medium truncate min-w-0">
                    {headerInfo.breadcrumb}
                  </span>
                </>
              )}
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#182C25] mb-2.5">
                  <span className="w-5 h-[1px] bg-[#9A744D]" aria-hidden="true" />
                  The Blush &amp; Brilliance Collection
                </span>
                <h1 className="font-cormorant font-normal text-[36px] sm:text-[46px] lg:text-[52px] text-[#161210] leading-[1.06] tracking-tight">
                  {headerInfo.title}
                </h1>
                <p className="font-inter font-light text-[13.5px] sm:text-[15px] text-[#5C4E47] mt-2.5 leading-[1.65] max-w-2xl">
                  {headerInfo.subtitle}
                </p>
              </div>

              {/* Live Atelier Snapshot Strip */}
              <div className="bg-[#FDFCFB] border border-[#DFD3C3] p-4 sm:p-5 shrink-0">
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-5 sm:gap-7">
                  <div>
                    <span className="block font-inter text-[10px] uppercase tracking-[1.4px] text-[#6E6059]">
                      Showing
                    </span>
                    <span className="font-cormorant text-[26px] text-[#161210] leading-none mt-1 block">
                      {isLoading ? "—" : `${filteredProducts.length}`}{" "}
                      <span className="text-[16px] text-[#5C4E47]">
                        {filteredProducts.length === 1 ? "Piece" : "Pieces"}
                      </span>
                    </span>
                  </div>

                  <div className="hidden sm:block w-[1px] h-9 bg-[#E5DCD2]" aria-hidden="true" />

                  <div>
                    <span className="block font-inter text-[10px] uppercase tracking-[1.4px] text-[#6E6059]">
                      Certification
                    </span>
                    <span className="font-inter text-[12px] font-medium text-[#182C25] mt-1 block">
                      IGI &amp; GIA Certified
                    </span>
                  </div>

                  <div className="hidden sm:block w-[1px] h-9 bg-[#E5DCD2]" aria-hidden="true" />

                  <Link
                    href="/offers"
                    className="inline-flex items-center gap-2 bg-[#182C25] hover:bg-[#161210] text-[#FDFCFB] px-4 py-2.5 font-inter text-[10.5px] uppercase tracking-[1.5px] transition-colors whitespace-nowrap"
                  >
                    <Tag className="w-3.5 h-3.5 text-[#D6B48F]" />
                    <span>Seasonal Offers{offerCount > 0 ? ` (${offerCount})` : ""}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Interactive Discovery & Filter Controls */}
        <section className="w-full bg-[#FDFCFB] border-b border-[#E5DCD2] px-4 sm:px-6 lg:px-8 pt-5 pb-4">
          <div className="w-full space-y-4">
            {/* Row 1: Category Tabs with Live Counts */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {availableCategories.map((cat) => {
                const isSelected = selectedCategory === cat;
                const count =
                  cat === "All"
                    ? categoryCounts.All || 0
                    : categoryCounts[cat.toLowerCase()] || 0;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 font-inter text-[11px] tracking-[1.4px] uppercase transition-colors border ${
                      isSelected
                        ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25] font-medium"
                        : "bg-white text-[#3A2D27] border-[#DFD3C3] hover:border-[#182C25]"
                    }`}
                  >
                    <span>{cat === "All" ? "All Jewelry" : cat}</span>
                    {!dbLoading && (
                      <span
                        className={`text-[10px] ${
                          isSelected ? "text-[#D6B48F]" : "text-[#888888]"
                        }`}
                      >
                        ({count})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Row 2: Interactive Inline Swatches, Diamond Cuts, Quick Toggles & Sort */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-3.5 sm:px-4 bg-[#F7F3EE] border border-[#E2D6C8]">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {/* Deep Filter Drawer Button */}
                <button
                  type="button"
                  onClick={() => setIsFilterDrawerOpen(true)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#182C25] hover:bg-[#161210] text-[#FDFCFB] font-inter font-medium text-[11px] tracking-[1.4px] uppercase transition-colors"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#D6B48F]" />
                  <span>All Filters</span>
                  {activeChips.length > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#D6B48F] text-[#161210] text-[10px] font-semibold">
                      {activeChips.length}
                    </span>
                  )}
                </button>

                {/* Inline One-Click Metal Swatches */}
                <div className="hidden sm:flex items-center gap-1.5 pl-2 border-l border-[#DFD3C3]">
                  <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-[#6E6059] mr-1">
                    Metal:
                  </span>
                  {METAL_FINISH_OPTIONS.map((metal) => {
                    const active = selectedMetal === metal.label;
                    if (!metal.swatch) {
                      return (
                        <button
                          key={metal.label}
                          type="button"
                          onClick={() => setSelectedMetal("All")}
                          className={`px-2.5 py-1 font-inter text-[10px] uppercase tracking-wider border transition-colors ${
                            active
                              ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25]"
                              : "bg-white text-[#5C4E47] border-[#DFD3C3] hover:border-[#182C25]"
                          }`}
                        >
                          All
                        </button>
                      );
                    }
                    return (
                      <button
                        key={metal.label}
                        type="button"
                        onClick={() =>
                          setSelectedMetal((prev) =>
                            prev === metal.label ? "All" : metal.label
                          )
                        }
                        title={metal.label}
                        aria-label={`Filter by ${metal.label}`}
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                          active
                            ? "ring-2 ring-offset-2 ring-[#182C25]"
                            : "ring-1 ring-black/15 hover:ring-[#182C25]"
                        }`}
                        style={{ backgroundColor: metal.swatch }}
                      />
                    );
                  })}
                </div>

                {/* Inline Quick Diamond Cut Icons (lg+) */}
                {availableDiamondShapes.length > 0 && (
                  <div className="hidden lg:flex items-center gap-1.5 pl-2 border-l border-[#DFD3C3]">
                    <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-[#6E6059] mr-1">
                      Cut:
                    </span>
                    {availableDiamondShapes.slice(0, 6).map((shape) => {
                      const active = selectedShape === shape.name;
                      return (
                        <button
                          key={shape.slug}
                          type="button"
                          onClick={() =>
                            setSelectedShape((prev) =>
                              prev === shape.name ? "All" : shape.name
                            )
                          }
                          title={`${shape.name} Cut`}
                          aria-label={`Filter by ${shape.name} cut`}
                          className={`w-8 h-8 border flex items-center justify-center transition-colors ${
                            active
                              ? "bg-[#182C25] border-[#182C25] text-[#D6B48F]"
                              : "bg-white border-[#DFD3C3] text-[#161210] hover:border-[#182C25]"
                          }`}
                        >
                          <StoneShapeIcon
                            shapeId={shape.slug}
                            className="w-5 h-5"
                            strokeWidth={active ? 1.15 : 0.85}
                          />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Quick Offers Only Toggle */}
                {offerCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setOnSaleOnly((prev) => !prev)}
                    className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 font-inter text-[10.5px] tracking-[1.2px] uppercase border transition-colors ${
                      onSaleOnly
                        ? "bg-[#182C25] text-[#D6B48F] border-[#182C25]"
                        : "bg-white text-[#3A2D27] border-[#DFD3C3] hover:border-[#182C25]"
                    }`}
                  >
                    <Tag className="w-3 h-3" />
                    <span>Offers ({offerCount})</span>
                  </button>
                )}

                {/* Ready to Ship Toggle */}
                <button
                  type="button"
                  onClick={() => setInStockOnly((prev) => !prev)}
                  className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 font-inter text-[10.5px] tracking-[1.2px] uppercase border transition-colors ${
                    inStockOnly
                      ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25]"
                      : "bg-white text-[#3A2D27] border-[#DFD3C3] hover:border-[#182C25]"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      inStockOnly ? "bg-[#D6B48F]" : "bg-[#16A34A]"
                    }`}
                  />
                  <span>Ready to Ship</span>
                </button>
              </div>

              {/* Right: View Density Switch + Sort Dropdown */}
              <div className="flex items-center gap-2.5 sm:gap-3 ml-auto">
                {/* 3-Col Large vs 4-Col Gallery View Toggle (xl+) */}
                <div
                  className="hidden xl:inline-flex items-center border border-[#DFD3C3] bg-white p-0.5"
                  role="group"
                  aria-label="Grid density"
                >
                  <button
                    type="button"
                    onClick={() => setGridDensity("3col")}
                    title="3-Column Editorial View"
                    aria-label="3 columns"
                    className={`p-1.5 transition-colors ${
                      gridDensity === "3col"
                        ? "bg-[#182C25] text-[#D6B48F]"
                        : "text-[#6E6059] hover:text-[#161210]"
                    }`}
                  >
                    <Grid3x3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setGridDensity("4col")}
                    title="4-Column Gallery View"
                    aria-label="4 columns"
                    className={`p-1.5 transition-colors ${
                      gridDensity === "4col"
                        ? "bg-[#182C25] text-[#D6B48F]"
                        : "text-[#6E6059] hover:text-[#161210]"
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="relative">
                  <label htmlFor="shop-sort" className="sr-only">
                    Sort products
                  </label>
                  <select
                    id="shop-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white border border-[#DFD3C3] hover:border-[#182C25] text-[#161210] pl-3 pr-8 py-2 text-[11px] font-inter font-medium tracking-[1px] uppercase focus:outline-none focus:border-[#182C25] appearance-none cursor-pointer"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        Sort: {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5C4E47] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            {/* Active Removable Filter Chips */}
            {activeChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onClear}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EFE8DF] border border-[#C9A47B]/60 text-[#161210] font-inter text-[11px] hover:bg-[#182C25] hover:text-[#FDFCFB] transition-colors"
                  >
                    <span>{chip.label}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 px-2.5 py-1 font-inter text-[10.5px] uppercase tracking-wider text-[#182C25] hover:text-[#9A744D] transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset All</span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Full-Width Product Grid */}
        <section className="w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
          {isLoading ? (
            <div
              className={`grid grid-cols-2 md:grid-cols-3 gap-x-3.5 gap-y-6 sm:gap-x-5 sm:gap-y-8 ${
                gridDensity === "3col" ? "xl:grid-cols-3" : "xl:grid-cols-4"
              }`}
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div
              className={`grid grid-cols-2 md:grid-cols-3 gap-x-3.5 gap-y-6 sm:gap-x-5 sm:gap-y-8 ${
                gridDensity === "3col" ? "xl:grid-cols-3" : "xl:grid-cols-4"
              }`}
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} rate_999={rate999} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center px-6 bg-[#EFE8DF] border border-[#DFD3C3]">
              <div className="w-12 h-12 bg-[#182C25] text-[#D6B48F] flex items-center justify-center mb-5">
                <RotateCcw className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h2 className="font-cormorant font-normal text-[30px] sm:text-[34px] text-[#161210] mb-2">
                No Matching Pieces Found
              </h2>
              <p className="font-inter font-light text-[14px] text-[#5C4E47] max-w-md mb-7 leading-relaxed">
                No lab-grown diamond designs matched every active filter. Clear your filters to view the full collection, or customize your own silhouette.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-7 py-3.5 bg-[#182C25] text-[#FDFCFB] font-inter font-medium text-[11px] tracking-[2px] uppercase hover:bg-[#161210] transition-colors"
                >
                  Reset All Filters
                </button>
                <Link
                  href="/custom-order"
                  className="px-7 py-3.5 bg-white border border-[#161210] text-[#161210] font-inter font-medium text-[11px] tracking-[2px] uppercase hover:bg-[#161210] hover:text-white transition-colors"
                >
                  Request Custom Design
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* Bottom Full-Width Atelier Noir Bespoke Concierge Band */}
        <section className="w-full bg-[#161210] text-[#FDFCFB] border-t border-[#C9A47B]/30 py-14 px-4 sm:px-6 lg:px-8">
          <div className="w-full flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-[#182C25] border border-[#C9A47B]/40 px-3 py-1 mb-3">
                <Compass className="w-3.5 h-3.5 text-[#D6B48F]" />
                <span className="font-inter text-[10px] uppercase tracking-[1.8px] text-[#D6B48F]">
                  Bespoke Atelier &amp; Sizing Support
                </span>
              </div>
              <h2 className="font-cormorant text-[32px] sm:text-[40px] leading-tight font-normal text-[#FDFCFB]">
                Searching for a specific carat size or custom setting?
              </h2>
              <p className="font-inter font-light text-[14px] text-[#CFC7BE] leading-[1.7] mt-2">
                Our studio team crafts bespoke engagement rings, upgraded center stones, and custom 14K, 18K, or Platinum silhouettes directly to your specifications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                href="/custom-order"
                className="inline-flex items-center gap-2 bg-[#D6B48F] hover:bg-[#FDFCFB] text-[#161210] px-7 py-4 font-inter font-medium text-[11px] uppercase tracking-[1.8px] transition-colors"
              >
                <span>Start Custom Request</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/size-guide"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-[#D6B48F] text-[#FDFCFB] hover:text-[#D6B48F] px-6 py-4 font-inter font-medium text-[11px] uppercase tracking-[1.8px] transition-colors"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>US Size Guide</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Slide-Out Refinement Drawer */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => setIsFilterDrawerOpen(false)}
            className="fixed inset-0 bg-[#161210]/55 backdrop-blur-xs transition-opacity"
            aria-hidden="true"
          />

          <aside
            className="relative z-10 w-[88vw] max-w-[400px] h-dvh bg-[#FDFCFB] border-r border-[#DFD3C3] shadow-2xl flex flex-col justify-between"
            aria-label="Filter jewelry"
          >
            {/* Drawer Header */}
            <div className="px-6 py-5 border-b border-[#DFD3C3] flex items-center justify-between bg-[#EFE8DF]">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="w-4 h-4 text-[#182C25]" />
                <h2 className="font-cormorant text-[26px] text-[#161210] font-normal">
                  Refine Selection
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsFilterDrawerOpen(false)}
                className="p-1.5 text-[#5C4E47] hover:text-[#161210] transition-colors"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Filters */}
            <div className="flex-1 overflow-y-auto px-6 custom-scrollbar">
              {/* Quick Toggles */}
              <div className="py-5 border-b border-[#E2D6C8] space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-inter font-semibold text-[11px] tracking-[1.5px] uppercase text-[#161210] block">
                      Ready to Ship Only
                    </span>
                    <span className="font-inter text-[11px] text-[#6E6059]">
                      Hide out-of-stock pieces
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={inStockOnly}
                    onClick={() => setInStockOnly((prev) => !prev)}
                    className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                      inStockOnly ? "bg-[#182C25]" : "bg-[#DFD3C3]"
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        inStockOnly ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {offerCount > 0 && (
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-inter font-semibold text-[11px] tracking-[1.5px] uppercase text-[#161210] block">
                        Seasonal Offers Only
                      </span>
                      <span className="font-inter text-[11px] text-[#6E6059]">
                        Show pieces with archive markdowns
                      </span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={onSaleOnly}
                      onClick={() => setOnSaleOnly((prev) => !prev)}
                      className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                        onSaleOnly ? "bg-[#182C25]" : "bg-[#DFD3C3]"
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                          onSaleOnly ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                )}
              </div>

              {/* Categories */}
              <FilterAccordion title="Category">
                <div className="flex flex-wrap gap-2">
                  {availableCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-2 text-[11px] tracking-wider uppercase font-inter border transition-colors ${
                        selectedCategory === cat
                          ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25] font-medium"
                          : "bg-white text-[#161210] border-[#DFD3C3] hover:border-[#182C25]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </FilterAccordion>

              {/* Collections (with safe naming filter) */}
              {collections.length > 0 && (
                <FilterAccordion title="Curated Collection">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCollectionId(null)}
                      className={`px-3.5 py-2 text-[11px] tracking-wider uppercase font-inter border transition-colors ${
                        !selectedCollectionId
                          ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25] font-medium"
                          : "bg-white text-[#161210] border-[#DFD3C3] hover:border-[#182C25]"
                      }`}
                    >
                      All
                    </button>
                    {collections.map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => setSelectedCollectionId(col.id)}
                        className={`px-3.5 py-2 text-[11px] tracking-wider uppercase font-inter border transition-colors ${
                          selectedCollectionId === col.id
                            ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25] font-medium"
                            : "bg-white text-[#161210] border-[#DFD3C3] hover:border-[#182C25]"
                        }`}
                      >
                        {getSafeCollectionName(col.name)}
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
                        className={`inline-flex items-center gap-2 px-3.5 py-2 text-[11px] tracking-wider uppercase font-inter border transition-colors ${
                          active
                            ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25] font-medium"
                            : "bg-white text-[#161210] border-[#DFD3C3] hover:border-[#182C25]"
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
                      className={`px-3.5 py-2 text-[11px] tracking-wider uppercase font-inter border transition-colors ${
                        selectedKarat === krt
                          ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25] font-medium"
                          : "bg-white text-[#161210] border-[#DFD3C3] hover:border-[#182C25]"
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
                    <span className="font-inter text-[12px] text-[#6E6059]">Up to</span>
                    <span className="font-inter font-semibold text-[14px] text-[#182C25]">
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
                    className="w-full accent-[#182C25] bg-[#EFE8DF] h-1.5 rounded-lg cursor-pointer"
                  />
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[1000, 2000, 3000, 10000].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setPriceRange(val)}
                        className={`px-2.5 py-1 text-[10.5px] font-inter border transition-colors ${
                          priceRange === val
                            ? "bg-[#182C25] border-[#182C25] text-[#FDFCFB] font-medium"
                            : "bg-white border-[#DFD3C3] text-[#5C4E47] hover:border-[#182C25]"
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
                      className={`h-14 border flex flex-col items-center justify-center font-inter text-[10px] uppercase tracking-wider transition-colors ${
                        selectedShape === "All"
                          ? "border-[#182C25] bg-[#182C25] text-[#D6B48F] font-semibold"
                          : "border-[#DFD3C3] bg-white text-[#5C4E47] hover:border-[#182C25]"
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
                          className={`h-14 border flex flex-col items-center justify-center gap-0.5 transition-colors ${
                            active
                              ? "border-[#182C25] bg-[#182C25] text-[#D6B48F]"
                              : "border-[#DFD3C3] bg-white text-[#3A2D27] hover:border-[#182C25]"
                          }`}
                        >
                          <StoneShapeIcon
                            shapeId={shape.slug}
                            className="w-6 h-6"
                            strokeWidth={active ? 1.15 : 0.85}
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
                      className={`px-3.5 py-2 text-[11px] tracking-wider uppercase font-inter border transition-colors ${
                        selectedSettingStyle === "All"
                          ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25] font-medium"
                          : "bg-white text-[#161210] border-[#DFD3C3] hover:border-[#182C25]"
                      }`}
                    >
                      All
                    </button>
                    {availableSettingStyles.map((style) => (
                      <button
                        key={style.slug}
                        type="button"
                        onClick={() => setSelectedSettingStyle(style.name)}
                        className={`px-3.5 py-2 text-[11px] tracking-wider uppercase font-inter border transition-colors ${
                          selectedSettingStyle === style.name
                            ? "bg-[#182C25] text-[#FDFCFB] border-[#182C25] font-medium"
                            : "bg-white text-[#161210] border-[#DFD3C3] hover:border-[#182C25]"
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
            <div className="p-5 border-t border-[#DFD3C3] bg-[#EFE8DF] flex gap-3">
              <button
                type="button"
                onClick={handleResetFilters}
                className="w-2/5 h-11 bg-white border border-[#161210]/30 text-[#161210] font-inter font-medium text-[11px] tracking-[1.6px] uppercase hover:border-[#161210] transition-colors"
              >
                Reset All
              </button>
              <button
                type="button"
                onClick={() => setIsFilterDrawerOpen(false)}
                className="w-3/5 h-11 bg-[#182C25] text-[#FDFCFB] font-inter font-medium text-[11px] tracking-[1.6px] uppercase flex items-center justify-center gap-1.5 hover:bg-[#161210] transition-colors"
              >
                <Check className="w-3.5 h-3.5 text-[#D6B48F]" />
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
