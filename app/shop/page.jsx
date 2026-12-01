"use client";

import { useState, useEffect, useRef, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/shop/ProductCard";
import { SlidersHorizontal, X, ChevronDown, RotateCcw } from "lucide-react";

import { supabase, mapSupabaseProduct } from "@/lib/supabase";
import { calculateProductPrice } from "@/lib/priceUtils";
import { SETTING_STYLES, DIAMOND_SHAPES } from "@/lib/constants";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";

export const dynamic = 'force-dynamic';


const categories = [
  "All", "Rings", "Necklaces", "Bangles", "Earrings", "Bracelets", 
  "Pendants", "Chains", "Mangalsutra", "Sets", "Anklets", "Nose Pins"
];

const metalTypes = ["All", "Gold", "White Gold", "Rose Gold", "Silver", "Platinum"];
const karats = ["All", "9K", "10K", "14K", "18K", "22K"];
const sortOptions = ["Featured", "Price Low to High", "Price High to Low", "Newest"];

// Skeleton card sub-component
function SkeletonCard() {
  return (
    <div className="bg-[#FDFCFB] flex flex-col border-t-[3px] border-t-transparent overflow-hidden h-full">
      {/* 1:1 aspect ratio block */}
      <div className="aspect-square w-full bg-[#F5EFEB] animate-pulse"></div>
      <div className="p-6 flex flex-col flex-grow space-y-4 pb-16">
        {/* Category */}
        <div className="h-[10px] w-20 bg-[#F5EFEB] animate-pulse rounded"></div>
        {/* Title */}
        <div className="h-5 w-5/6 bg-[#F5EFEB] animate-pulse rounded"></div>
        {/* Price & Metal */}
        <div className="mt-auto space-y-2">
          <div className="h-[18px] w-24 bg-[#F5EFEB] animate-pulse rounded"></div>
          <div className="h-[14px] w-16 bg-[#F5EFEB] animate-pulse rounded"></div>
        </div>
      </div>
    </div>
  );
}

function ShopInner() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const metalParam = searchParams.get("metal");
  const karatParam = searchParams.get("karat");
  const collectionParam = searchParams.get("collection");
  const settingStyleParam = searchParams.get("setting_style");
  const shapeParam = searchParams.get("shape");

  const [products, setProducts] = useState([]);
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
  const [sortBy, setSortBy] = useState("Featured");
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const isFirstMount = useRef(true);

  // Sync category query parameter if it exists
  useEffect(() => {
    if (categoryParam) {
      const matched = categories.find(
        (c) => c.toLowerCase() === categoryParam.toLowerCase()
      );
      if (matched) {
        setSelectedCategory(matched);
      }
    }
  }, [categoryParam]);

  // Sync metal query parameter
  useEffect(() => {
    if (metalParam) {
      const matched = metalTypes.find(
        (m) => m.toLowerCase().replace(' ', '-') === metalParam.toLowerCase()
      );
      if (matched) setSelectedMetal(matched);
    }
  }, [metalParam]);

  // Sync karat query parameter
  useEffect(() => {
    if (karatParam) {
      const matched = karats.find(
        (k) => k.toLowerCase() === karatParam.toLowerCase()
      );
      if (matched) setSelectedKarat(matched);
    }
  }, [karatParam]);

  // Sync setting style query parameter
  useEffect(() => {
    if (settingStyleParam) {
      const matched = SETTING_STYLES.find(
        (s) => s.slug === settingStyleParam
      );
      if (matched) setSelectedSettingStyle(matched.name);
    }
  }, [settingStyleParam]);

  // Sync diamond shape query parameter
  useEffect(() => {
    if (shapeParam) {
      const matched = DIAMOND_SHAPES.find(
        (s) => s.slug === shapeParam
      );
      if (matched) setSelectedShape(matched.name);
    }
  }, [shapeParam]);

  // Fetch collection ID if collection query parameter exists
  useEffect(() => {
    async function fetchCollectionId() {
      if (collectionParam) {
        const { data } = await supabase
          .from("collections")
          .select("id")
          .eq("slug", collectionParam)
          .maybeSingle();
        
        if (data) {
          setSelectedCollectionId(data.id);
        } else {
          setSelectedCollectionId(null);
        }
      } else {
        setSelectedCollectionId(null);
      }
    }
    fetchCollectionId();
  }, [collectionParam]);

  // Fetch products and gold rate from Supabase on mount
  useEffect(() => {
    async function fetchData() {
      try {
        const productsPromise = supabase
          .from("products")
          .select("*")
          .eq("is_active", true);

        const ratePromise = supabase
          .from("gold_rates")
          .select("rate_999")
          .eq("id", 1)
          .maybeSingle();
        const [productsRes, rateRes] = await Promise.all([productsPromise, ratePromise]);

        if (rateRes.error) {
          console.error("Error fetching gold rate:", rateRes.error);
        } else if (rateRes.data) {
          setRate999(rateRes.data.rate_999);
        }
        if (productsRes.error) {
          console.error("Error fetching products from Supabase:", productsRes.error);
        } else if (productsRes.data) {
          setProducts(productsRes.data.map(mapSupabaseProduct));
        }
      } catch (err) {
        console.error("Unexpected error loading products:", err);
      } finally {
        setDbLoading(false);
      }
    }
    fetchData();
  }, []);

  // Trigger loading skeleton state on filter/sorting changes
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    
    setFilterLoading(true);
    const timer = setTimeout(() => {
      setFilterLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, [selectedCategory, selectedMetal, selectedKarat, selectedSettingStyle, selectedShape, sortBy, selectedCollectionId]);

  // Handle body scroll lock for mobile drawer
  useEffect(() => {
    if (isMobileDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileDrawerOpen]);

  const isLoading = dbLoading || filterLoading;

  // Reset all filters back to default values
  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSelectedCollectionId(null);
    setPriceRange(10000);
    setSelectedMetal("All");
    setSelectedKarat("All");
    setSelectedSettingStyle("All");
    setSelectedShape("All");
    setSortBy("Featured");
  };

  const activeSettingStyles = useMemo(() => {
    const styles = new Set();
    products.forEach(p => {
      if (p.setting_style) styles.add(p.setting_style);
    });
    return styles;
  }, [products]);

  const filteredSettingStyles = useMemo(() => {
    return SETTING_STYLES.filter((style) =>
      activeSettingStyles.has(style.slug) || activeSettingStyles.has(style.name)
    );
  }, [activeSettingStyles]);

  const activeShapeIds = useMemo(() => {
    const shapes = new Set();
    products.forEach(p => {
      if (p.colour_variants && Array.isArray(p.colour_variants)) {
        p.colour_variants.forEach(v => {
          if (v.shapes && Array.isArray(v.shapes)) {
            v.shapes.forEach(s => {
              if (s.shape_id) shapes.add(s.shape_id.toLowerCase().trim());
            });
          }
        });
      }
    });
    return shapes;
  }, [products]);

  const filteredDiamondShapesList = useMemo(() => {
    return DIAMOND_SHAPES.filter(shape => activeShapeIds.has(shape.slug.toLowerCase()));
  }, [activeShapeIds]);

  const activeCategories = useMemo(() => {
    const cats = new Set();
    products.forEach(p => {
      if (p.category) cats.add(p.category.toLowerCase());
    });
    return cats;
  }, [products]);

  const filteredCategoriesList = useMemo(() => {
    return categories.filter(c => c === "All" || activeCategories.has(c.toLowerCase()));
  }, [activeCategories]);

  const activeMetalTypes = useMemo(() => {
    const metals = new Set();
    products.forEach(p => {
      if (p.metalType) metals.add(p.metalType.toLowerCase());
    });
    return metals;
  }, [products]);

  const filteredMetalTypesList = useMemo(() => {
    return metalTypes.filter(m => m === "All" || activeMetalTypes.has(m.toLowerCase()));
  }, [activeMetalTypes]);

  const activeKarats = useMemo(() => {
    const kSet = new Set();
    products.forEach(p => {
      if (p.karat) kSet.add(p.karat.toLowerCase());
      if (p.available_karats && Array.isArray(p.available_karats)) {
        p.available_karats.forEach(k => kSet.add(k.toLowerCase()));
      }
    });
    return kSet;
  }, [products]);

  const filteredKaratsList = useMemo(() => {
    return karats.filter(k => k === "All" || activeKarats.has(k.toLowerCase()));
  }, [activeKarats]);

  // Filtered and sorted products memoized
  const filteredProducts = useMemo(() => {
    // Apply live pricing to products before filtering and sorting
    let result = products.map((p) => {
      const { priceVal, price, hasLivePrice } = calculateProductPrice(p, rate999);
      return {
        ...p,
        priceVal,
        price,
        hasLivePrice,
      };
    });

    // Filter by Collection
    if (selectedCollectionId) {
      result = result.filter(
        (p) => p.collection_ids && p.collection_ids.includes(selectedCollectionId)
      );
    }

    // Filter by Category
    if (selectedCategory !== "All") {
      result = result.filter(
        (p) => p.category && p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by Setting Style
    if (selectedSettingStyle !== "All") {
      result = result.filter(
        (p) => p.setting_style && p.setting_style === selectedSettingStyle
      );
    }

    // Filter by Diamond Shape
    if (selectedShape !== "All") {
      result = result.filter((p) => {
        if (!p.colour_variants || !Array.isArray(p.colour_variants)) return false;
        return p.colour_variants.some(v => 
          v.shapes && Array.isArray(v.shapes) && v.shapes.some(s => {
             const matchedShape = DIAMOND_SHAPES.find(ds => ds.name === selectedShape);
             return matchedShape && s.shape_id.toLowerCase() === matchedShape.slug;
          })
        );
      });
    }

    // Filter by Price Range
    result = result.filter((p) => p.priceVal <= priceRange);

    // Filter by Metal Type
    if (selectedMetal !== "All") {
      result = result.filter((p) => p.metalType === selectedMetal);
    }

    // Filter by Karat
    if (selectedKarat !== "All") {
      result = result.filter((p) => p.karat === selectedKarat);
    }

    // Sorting
    if (sortBy === "Price Low to High") {
      result.sort((a, b) => a.priceVal - b.priceVal);
    } else if (sortBy === "Price High to Low") {
      result.sort((a, b) => b.priceVal - a.priceVal);
    } else if (sortBy === "Newest") {
      result.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    } else {
      // "Featured": default order by ID (or DB id)
      result.sort((a, b) => a.id - b.id);
    }

    return result;
  }, [products, selectedCategory, priceRange, selectedMetal, selectedKarat, selectedSettingStyle, selectedShape, sortBy, rate999, selectedCollectionId]);

  // Content for filters to share between desktop sidebar and mobile drawer
  const renderFilters = () => (
    <>
      {/* Category Selection */}
      <div className="pb-6 border-b border-[#3A2D27]/10">
        <h4 className="font-inter font-medium text-[13px] tracking-wider uppercase text-[#3A2D27] mb-4">
          Categories
        </h4>
        <div className="flex flex-wrap gap-2">
          {filteredCategoriesList.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-[10px] tracking-wider uppercase font-inter transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-[#CFA886] text-white font-medium"
                  : "bg-white text-[#3A2D27] border border-[#E5E5E5]/60 hover:border-[#CFA886] hover:text-[#CFA886]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Slider */}
      <div className="py-6 border-b border-[#3A2D27]/10">
        <div className="flex justify-between items-center mb-3">
          <h4 className="font-inter font-medium text-[13px] tracking-wider uppercase text-[#3A2D27]">
            Price Range
          </h4>
          <span className="font-inter font-medium text-[13px] text-[#CFA886]">
            ${priceRange.toLocaleString("en-US")}
          </span>
        </div>
        <input
          type="range"
          min="100"
          max="10000"
          step="100"
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full accent-[#CFA886] bg-white border border-[#E5E5E5] h-1.5 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#888888] font-inter mt-2">
          <span>$100</span>
          <span>$10,000+</span>
        </div>
      </div>

      {/* Metal Type */}
      <div className="py-6 border-b border-[#3A2D27]/10">
        <h4 className="font-inter font-medium text-[13px] tracking-wider uppercase text-[#3A2D27] mb-4">
          Metal Type
        </h4>
        <div className="flex flex-wrap gap-2">
          {filteredMetalTypesList.map((metal) => (
            <button
              key={metal}
              onClick={() => setSelectedMetal(metal)}
              className={`px-3 py-1.5 rounded-full text-[10px] tracking-wider uppercase font-inter transition-all duration-300 ${
                selectedMetal === metal
                  ? "bg-[#CFA886] text-white font-medium"
                  : "bg-white text-[#3A2D27] border border-[#E5E5E5]/60 hover:border-[#CFA886] hover:text-[#CFA886]"
              }`}
            >
              {metal}
            </button>
          ))}
        </div>
      </div>

      {/* Karats */}
      <div className="py-6 border-b border-[#3A2D27]/10">
        <h4 className="font-inter font-medium text-[13px] tracking-wider uppercase text-[#3A2D27] mb-4">
          Karat
        </h4>
        <div className="flex flex-wrap gap-2">
          {filteredKaratsList.map((k) => (
            <button
              key={k}
              onClick={() => setSelectedKarat(k)}
              className={`px-3.5 py-1.5 rounded-full text-[10px] tracking-wider uppercase font-inter transition-all duration-300 ${
                selectedKarat === k
                  ? "bg-[#CFA886] text-white font-medium"
                  : "bg-white text-[#3A2D27] border border-[#E5E5E5]/60 hover:border-[#CFA886] hover:text-[#CFA886]"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      {/* Setting Style */}
      {filteredSettingStyles.length > 0 && (
        <div className="py-6 border-b border-[#3A2D27]/10">
          <h4 className="font-inter font-medium text-[13px] tracking-wider uppercase text-[#3A2D27] mb-4">
            Setting Style
          </h4>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedSettingStyle("All")}
              className={`px-3 py-1.5 rounded-full text-[10px] tracking-wider uppercase font-inter transition-all duration-300 ${
                selectedSettingStyle === "All"
                  ? "bg-[#CFA886] text-white font-medium"
                  : "bg-white text-[#3A2D27] border border-[#E5E5E5]/60 hover:border-[#CFA886] hover:text-[#CFA886]"
              }`}
            >
              All
            </button>
            {filteredSettingStyles.map((style) => (
              <button
                key={style.slug}
                onClick={() => setSelectedSettingStyle(style.name)}
                className={`px-3 py-1.5 rounded-full text-[10px] tracking-wider uppercase font-inter transition-all duration-300 ${
                  selectedSettingStyle === style.name
                    ? "bg-[#CFA886] text-white font-medium"
                    : "bg-white text-[#3A2D27] border border-[#E5E5E5]/60 hover:border-[#CFA886] hover:text-[#CFA886]"
                }`}
              >
                {style.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Diamond Shape */}
      <div className="py-6 border-b border-[#3A2D27]/10">
        <h4 className="font-inter font-medium text-[13px] tracking-wider uppercase text-[#3A2D27] mb-4">
          Diamond Shape
        </h4>
        <div className="flex flex-wrap gap-2 items-center">
          <button
            onClick={() => setSelectedShape("All")}
            className={`px-3 py-1.5 rounded-full text-[10px] tracking-wider uppercase font-inter transition-all duration-300 h-[34px] ${
              selectedShape === "All"
                ? "bg-[#CFA886] text-white font-medium border-transparent"
                : "bg-white text-[#3A2D27] border border-[#E5E5E5]/60 hover:border-[#CFA886] hover:text-[#CFA886]"
            }`}
          >
            All
          </button>
          {filteredDiamondShapesList.map((shape) => (
            <button
              key={shape.slug}
              onClick={() => setSelectedShape(shape.name)}
              title={shape.name}
              className={`w-10 h-10 flex items-center justify-center transition-colors duration-300 ${
                selectedShape === shape.name
                  ? "text-[#CFA886]"
                  : "text-[#3A2D27] hover:text-[#CFA886]"
              }`}
            >
              <StoneShapeIcon 
                shapeId={shape.slug} 
                className="w-9 h-9" 
                strokeWidth={selectedShape === shape.name ? 0.9 : 0.6} 
              />
            </button>
          ))}
        </div>
      </div>

      {/* Sorting */}
      <div className="py-6">
        <h4 className="font-inter font-medium text-[13px] tracking-wider uppercase text-[#3A2D27] mb-4">
          Sort By
        </h4>
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full bg-white border border-[#E5E5E5] text-[#3A2D27] px-3.5 py-3 text-[11px] font-inter tracking-wider rounded-md focus:outline-none focus:border-[#CFA886] appearance-none cursor-pointer pr-10 uppercase"
          >
            {sortOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-[#3A2D27]">
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#3A2D27]">
      <Navbar />

      <main className="flex-grow py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-[1600px] min-[901px]:max-w-none mx-auto w-full">
        {/* Header Title Section */}
        <div className="flex flex-col items-center mb-12 md:mb-16 text-center">
          <h1 className="font-cormorant font-normal text-[40px] sm:text-[48px] text-[#3A2D27] tracking-wide leading-tight mb-3">
            Our Collection
          </h1>
          <p className="font-inter font-light text-[15px] sm:text-[16px] text-[#888888] max-w-[480px]">
            Lab-grown diamonds, crafted for everyday luxury
          </p>
          <div className="w-12 h-[1px] bg-[#3A2D27]/20 mt-5"></div>
        </div>

        <div className="flex flex-col min-[901px]:flex-row gap-10 items-start">
          
          {/* DESKTOP SIDEBAR FILTER */}
          <aside className="hidden min-[901px]:block flex-shrink-0 w-72 bg-[#F5EFEB] p-8 rounded-lg space-y-2 sticky top-24 max-h-[calc(100dvh-120px)] overflow-y-auto custom-scrollbar">
            <div className="flex justify-between items-center mb-6 pb-2 border-b border-[#3A2D27]/10">
              <span className="font-inter font-medium text-[14px] uppercase tracking-wider text-[#3A2D27]">Filters</span>
              {(selectedCategory !== "All" || selectedCollectionId !== null || priceRange !== 10000 || selectedMetal !== "All" || selectedKarat !== "All" || selectedSettingStyle !== "All" || selectedShape !== "All" || sortBy !== "Featured") && (
                <button
                  onClick={handleResetFilters}
                  className="font-inter text-[10px] text-[#888888] hover:text-[#CFA886] transition-colors uppercase tracking-wider flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3 h-3" />
                  Clear All
                </button>
              )}
            </div>
            {renderFilters()}
          </aside>

          {/* PRODUCTS MAIN SECTION */}
          <section className="flex-1 flex flex-col min-w-0">
            
            {/* MOBILE FILTER TRIGGER BAR */}
            <div className="flex justify-between items-center mb-6 min-[901px]:hidden bg-[#F5EFEB]/40 p-4 rounded-md border border-[#F5EFEB]">
              <button
                onClick={() => setIsMobileDrawerOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-[#F5EFEB] text-[#3A2D27] rounded-md font-inter font-medium text-[11px] tracking-wider uppercase border border-[#E5E5E5]/60 hover:bg-[#CFA886]/10 hover:border-[#CFA886] transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 stroke-[1.5]" />
                Filters & Sort
              </button>
              <span className="font-inter font-light text-[12px] text-[#888888]">
                {isLoading ? "..." : `${filteredProducts.length} ${filteredProducts.length === 1 ? 'Item' : 'Items'}`}
              </span>
            </div>

            {/* PRODUCT GRID OR SKELETON OR EMPTY STATE */}
            {isLoading ? (
              <div className="grid grid-cols-2 min-[901px]:grid-cols-3 min-[1280px]:grid-cols-4 gap-x-6 gap-y-10">
                {Array.from({ length: 6 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 min-[901px]:grid-cols-3 min-[1280px]:grid-cols-4 gap-x-6 gap-y-10">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} rate_999={rate999} />
                ))}
              </div>
            ) : (
              /* NO PRODUCTS FOUND EMPTY STATE */
              <div className="flex flex-col items-center justify-center py-20 text-center px-4 bg-[#F5EFEB] rounded-lg border border-[#F5EFEB]">
                <div className="w-14 h-14 rounded-full bg-[#F5EFEB] flex items-center justify-center mb-6 text-[#CFA886]">
                  <RotateCcw className="w-5 h-5 stroke-[1.5]" />
                </div>
                <h3 className="font-cormorant font-normal text-[24px] sm:text-[28px] text-[#3A2D27] mb-3">
                  No Pieces Found
                </h3>
                <p className="font-inter font-light text-[14px] text-[#888888] max-w-[340px] mb-8 leading-relaxed">
                  We could not find any jewelry matching your current filter choices. Adjust filters or reset them.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-3 bg-[#3A2D27] text-white font-inter font-medium text-[11px] tracking-[1.5px] uppercase hover:bg-[#CFA886] transition-colors duration-300"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />

      {/* MOBILE DRAWER DIALOG / SIDE SHEET */}
      {isMobileDrawerOpen && (
        <div className="fixed inset-0 z-50 flex min-[901px]:hidden">
          {/* Backdrop blur overlay */}
          <div
            onClick={() => setIsMobileDrawerOpen(false)}
            className="fixed inset-0 bg-[#3A2D27]/40 backdrop-blur-sm transition-opacity duration-300"
          ></div>

          {/* Drawer content panel */}
          <div className="fixed top-0 left-0 bottom-0 w-[85%] max-w-[360px] bg-white p-6 shadow-2xl flex flex-col justify-between z-50 animate-in slide-in-from-left duration-300">
            <div className="flex justify-between items-center pb-4 border-b border-[#F5EFEB] mb-6">
              <span className="font-inter font-medium text-[14px] uppercase tracking-wider text-[#3A2D27]">
                Filters & Sort
              </span>
              <button
                onClick={() => setIsMobileDrawerOpen(false)}
                className="p-1 hover:text-[#CFA886] transition-colors text-[#3A2D27]"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Filters Content */}
            <div className="flex-grow overflow-y-auto pr-1 space-y-2">
              {renderFilters()}
            </div>

            {/* Sticky bottom CTA actions */}
            <div className="pt-4 border-t border-[#F5EFEB] mt-6 flex gap-4">
              <button
                onClick={() => {
                  handleResetFilters();
                  setIsMobileDrawerOpen(false);
                }}
                className="w-1/2 py-3 border border-[#3A2D27] text-[#3A2D27] font-inter font-medium text-[11px] tracking-wider uppercase hover:bg-[#F5EFEB] transition-colors text-center"
              >
                Reset All
              </button>
              <button
                onClick={() => setIsMobileDrawerOpen(false)}
                className="w-1/2 py-3 bg-[#3A2D27] text-white font-inter font-medium text-[11px] tracking-wider uppercase hover:bg-[#CFA886] transition-colors text-center"
              >
                Apply
              </button>
            </div>
          </div>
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
