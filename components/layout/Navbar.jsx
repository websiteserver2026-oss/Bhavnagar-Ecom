"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, User, ShoppingBag, Heart, Menu, X, ChevronDown } from "lucide-react";
import { useCart } from "@/lib/CartContext";
import { supabase } from "@/lib/supabase";
import { usePathname } from "next/navigation";
import { CATEGORIES, DIAMOND_SHAPES } from "@/lib/constants";
import SearchOverlay from "@/components/layout/SearchOverlay";
import AnnouncementBanner from "@/components/layout/AnnouncementBanner";
import CartDrawer from "@/components/layout/CartDrawer";

const US_NAV_CATEGORIES = CATEGORIES.filter((c) =>
  ["rings", "necklaces", "earrings", "bracelets", "pendants", "sets"].includes(c.slug)
);

const US_ENGAGEMENT_STYLES = [
  { name: "Solitaire (4 Prong)", slug: "4-prong" },
  { name: "Halo", slug: "halo" },
  { name: "Hidden Halo", slug: "hidden-halo" },
  { name: "Bezel", slug: "bezel" },
  { name: "Cathedral", slug: "cathedral" },
  { name: "Knife Edge", slug: "knife-edge" },
];

const US_NAV_SHAPES = DIAMOND_SHAPES.slice(0, 6);

const US_METALS = [
  {
    label: "14K White Gold",
    query: "metal=white-gold&karat=14k",
    image: "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/sample-catalog/p01-white-1.jpg",
  },
  {
    label: "14K Yellow Gold",
    query: "metal=yellow-gold&karat=14k",
    image: "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/sample-catalog/p01-yellow-1.jpg",
  },
  {
    label: "14K Rose Gold",
    query: "metal=rose-gold&karat=14k",
    image: "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/sample-catalog/p02-rose-1.jpg",
  },
  {
    label: "18K Gold",
    query: "karat=18k",
    image: "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/sample-catalog/p02-yellow-1.jpg",
  },
  {
    label: "950 Platinum",
    query: "metal=platinum",
    image: "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/sample-catalog/p04-white-1.jpg",
  },
];

const DISCOVER_GROUPS = [
  {
    heading: "Our House",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Why Lab-Grown", href: "/why-lab-grown" },
      { label: "Our Craft", href: "/our-craft" },
    ],
  },
  {
    heading: "Buyer Guides",
    links: [
      { label: "Diamond & Metal Guide", href: "/learn" },
      { label: "IGI & GIA Reports", href: "/certificate" },
      { label: "US Ring & Size Guide", href: "/size-guide" },
    ],
  },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileSection, setOpenMobileSection] = useState(null);
  const [openMobileSub, setOpenMobileSub] = useState(null);
  const { totalCount, openCart } = useCart();
  const [accountLink, setAccountLink] = useState("/account/login");
  const pathname = usePathname();
  const isHomepage = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);

  const [isJewelryOpen, setIsJewelryOpen] = useState(false);
  const [isEngagementOpen, setIsEngagementOpen] = useState(false);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [collections, setCollections] = useState([]);
  const [previewData, setPreviewData] = useState({ imageUrl: "", label: "" });

  const jewelryTimeoutRef = useRef(null);
  const engagementTimeoutRef = useRef(null);
  const storyTimeoutRef = useRef(null);
  const hasPreloadedRef = useRef(false);

  const openMenu = (setter, ref) => {
    if (ref.current) clearTimeout(ref.current);
    setIsJewelryOpen(setter === setIsJewelryOpen);
    setIsEngagementOpen(setter === setIsEngagementOpen);
    setIsStoryOpen(setter === setIsStoryOpen);
  };

  const closeMenu = (setter, ref) => {
    ref.current = setTimeout(() => {
      setter(false);
    }, 150);
  };

  useEffect(() => {
    async function fetchCollections() {
      const { data } = await supabase
        .from("collections")
        .select("id, name, slug, cover_image_url")
        .order("name");
      if (data) {
        setCollections(data);
        if (data.length > 0) {
          setPreviewData({ imageUrl: data[0].cover_image_url || "", label: data[0].name });
        }
      }
    }
    fetchCollections();
  }, []);

  useEffect(() => {
    if (!isJewelryOpen && collections.length > 0) {
      setPreviewData({ imageUrl: collections[0].cover_image_url || "", label: collections[0].name });
    }
  }, [isJewelryOpen, collections]);

  useEffect(() => {
    if (isJewelryOpen && !hasPreloadedRef.current) {
      hasPreloadedRef.current = true;
      const urls = [
        ...collections.map((c) => c.cover_image_url).filter(Boolean),
        ...US_NAV_CATEGORIES.map((c) => c.image).filter(Boolean),
        ...US_METALS.map((m) => m.image).filter(Boolean),
        ...US_NAV_SHAPES.map((s) => s.image).filter(Boolean),
      ];
      urls.forEach((url) => {
        const img = new window.Image();
        img.src = url;
      });
    }
  }, [isJewelryOpen, collections]);

  useEffect(() => {
    if (!isHomepage) return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomepage]);

  useEffect(() => {
    async function checkAuth() {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setAccountLink(session ? "/account" : "/account/login");
    }
    checkAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setAccountLink(session ? "/account" : "/account/login");
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const anyDropdownOpen = isJewelryOpen || isEngagementOpen || isStoryOpen;
  const isTransparent = false;
  const navPosition = "sticky";
  const navBackground = anyDropdownOpen
    ? "bg-[#FDFCFB] border-b border-[#E8DFD8] shadow-sm"
    : "bg-[#FDFCFB]/95 backdrop-blur-md border-b border-[#E8DFD8] shadow-[0_4px_20px_rgba(58,45,39,0.04)]";

  const navForeground = "text-[#3A2D27]";
  const linkClass =
    `text-[10px] xl:text-[11px] font-medium tracking-[0.08em] xl:tracking-[0.14em] ${navForeground} hover:text-[#CFA886] transition-colors duration-300 uppercase whitespace-nowrap`;

  return (
    <>
      <header className={`${navPosition} top-0 z-50 w-full transition-all duration-300`}>
        <AnnouncementBanner />
        <div
          className={`w-full px-4 sm:px-6 lg:px-8 xl:px-10 h-20 flex lg:flex xl:grid xl:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4 transition-colors duration-300 ${navBackground}`}
        >
          {/* LEFT ZONE: Mobile Hamburger+Search (<lg) OR US Desktop Links (lg+) */}
          <div className="flex items-center">
            {/* Mobile / Tablet Trigger */}
            <div className="flex lg:hidden items-center space-x-1">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className={`p-2 ${navForeground} hover:text-[#CFA886] focus:outline-none transition-colors duration-300`}
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5 stroke-[1.5]" />
              </button>
              <button
                onClick={() => setIsSearchOpen(true)}
                className={`p-2 ${navForeground} hover:text-[#CFA886] transition-colors duration-300`}
                aria-label="Search"
              >
                <Search className="w-[18px] h-[18px] stroke-[1.5]" />
              </button>
            </div>

            {/* Desktop Left Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-3 xl:space-x-5">
              {/* 1. Fine Jewelry Mega-Menu */}
              <div
                onMouseEnter={() => openMenu(setIsJewelryOpen, jewelryTimeoutRef)}
                onMouseLeave={() => closeMenu(setIsJewelryOpen, jewelryTimeoutRef)}
                className="py-2 static"
              >
                <button
                  onClick={() => setIsJewelryOpen((prev) => !prev)}
                  className={`${linkClass} ${isJewelryOpen ? "text-[#CFA886]" : ""} flex items-center gap-1`}
                >
                  Fine Jewelry
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-300 ${isJewelryOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Full-Width Luxury Mega Menu */}
                <div
                  className={`absolute left-0 top-full w-full bg-[#FDFCFB] border-t border-b border-[#E8DFD8] shadow-xl transition-all duration-300 overflow-hidden ${
                    isJewelryOpen ? "opacity-100 visible max-h-[75vh]" : "opacity-0 invisible max-h-0"
                  }`}
                >
                  <div className="w-full max-w-[1400px] mx-auto flex h-full max-h-[75vh]">
                    {/* Left Preview Image */}
                    <div className="w-1/3 bg-[#F5EFEB] border-r border-[#E8DFD8] h-full flex flex-col overflow-hidden">
                      <div className="w-full flex-1 relative min-h-[280px]">
                        {previewData.imageUrl ? (
                          <>
                            <img
                              src={previewData.imageUrl}
                              alt={previewData.label}
                              className="w-full h-full object-cover"
                            />
                            {previewData.label && (
                              <div className="absolute bottom-4 left-4 right-4 bg-[#FDFCFB]/90 backdrop-blur-sm border border-[#E8DFD8] px-3.5 py-2">
                                <p className="font-serif text-[16px] text-[#3A2D27] leading-tight">
                                  {previewData.label}
                                </p>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#3A2D27]/40 text-sm bg-[#F5EFEB]">
                            Blush &amp; Brilliance
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right 4 Columns */}
                    <div className="w-2/3 p-10 grid grid-cols-4 gap-8 overflow-y-auto">
                      {/* Collections */}
                      <div>
                        <h4 className="text-[11px] font-semibold tracking-widest text-[#3A2D27]/50 uppercase mb-5">
                          Collections
                        </h4>
                        <ul className="space-y-3">
                          {collections.map((collection) => (
                            <li key={collection.id}>
                              <Link
                                href={`/shop?collection=${collection.slug}`}
                                onClick={() => setIsJewelryOpen(false)}
                                onMouseEnter={() =>
                                  setPreviewData({
                                    imageUrl: collection.cover_image_url || "",
                                    label: collection.name,
                                  })
                                }
                                className="text-[12px] font-medium tracking-wider text-[#3A2D27] hover:text-[#CFA886] transition-colors duration-200"
                              >
                                {collection.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Categories */}
                      <div>
                        <h4 className="text-[11px] font-semibold tracking-widest text-[#3A2D27]/50 uppercase mb-5">
                          Category
                        </h4>
                        <ul className="space-y-3">
                          {US_NAV_CATEGORIES.map((category) => (
                            <li key={category.slug}>
                              <Link
                                href={`/shop?category=${category.slug}`}
                                onClick={() => setIsJewelryOpen(false)}
                                onMouseEnter={() =>
                                  setPreviewData({
                                    imageUrl: category.image,
                                    label: category.name,
                                  })
                                }
                                className="text-[12px] font-medium tracking-wider text-[#3A2D27] hover:text-[#CFA886] transition-colors duration-200"
                              >
                                {category.name}
                              </Link>
                            </li>
                          ))}
                          <li className="pt-2 border-t border-[#E8DFD8]">
                            <Link
                              href="/shop"
                              onClick={() => setIsJewelryOpen(false)}
                              className="text-[11px] font-semibold uppercase tracking-widest text-[#CFA886] hover:text-[#3A2D27] transition-colors"
                            >
                              Shop All Jewelry &rarr;
                            </Link>
                          </li>
                        </ul>
                      </div>

                      {/* Metals */}
                      <div>
                        <h4 className="text-[11px] font-semibold tracking-widest text-[#3A2D27]/50 uppercase mb-5">
                          Precious Metal
                        </h4>
                        <ul className="space-y-3">
                          {US_METALS.map((metal) => (
                            <li key={metal.label}>
                              <Link
                                href={`/shop?${metal.query}`}
                                onClick={() => setIsJewelryOpen(false)}
                                onMouseEnter={() =>
                                  setPreviewData({
                                    imageUrl: metal.image,
                                    label: metal.label,
                                  })
                                }
                                className="text-[12px] font-medium tracking-wider text-[#3A2D27] hover:text-[#CFA886] transition-colors duration-200"
                              >
                                {metal.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Diamond Shapes */}
                      <div>
                        <h4 className="text-[11px] font-semibold tracking-widest text-[#3A2D27]/50 uppercase mb-5">
                          Diamond Shape
                        </h4>
                        <ul className="space-y-3">
                          {US_NAV_SHAPES.map((shape) => (
                            <li key={shape.slug}>
                              <Link
                                href={`/shop?shape=${shape.slug}`}
                                onClick={() => setIsJewelryOpen(false)}
                                onMouseEnter={() =>
                                  setPreviewData({
                                    imageUrl: shape.image,
                                    label: shape.name,
                                  })
                                }
                                className="text-[12px] font-medium tracking-wider text-[#3A2D27] hover:text-[#CFA886] transition-colors duration-200"
                              >
                                {shape.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Engagement Dropdown */}
              <div
                onMouseEnter={() => openMenu(setIsEngagementOpen, engagementTimeoutRef)}
                onMouseLeave={() => closeMenu(setIsEngagementOpen, engagementTimeoutRef)}
                className="relative py-2"
              >
                <button
                  onClick={() => setIsEngagementOpen((prev) => !prev)}
                  className={`${linkClass} ${isEngagementOpen ? "text-[#CFA886]" : ""} flex items-center gap-1`}
                >
                  Engagement
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-300 ${isEngagementOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className={`absolute left-0 top-full mt-0 w-56 bg-[#FDFCFB] border border-[#E8DFD8] shadow-lg transition-all duration-200 z-50 ${
                    isEngagementOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1"
                  }`}
                >
                  <div className="py-2">
                    <Link
                      href="/shop?category=rings"
                      onClick={() => setIsEngagementOpen(false)}
                      className="block px-4 py-2.5 text-[11px] font-semibold tracking-widest text-[#3A2D27] hover:bg-[#F5EFEB] hover:text-[#CFA886] transition-colors uppercase border-b border-[#E8DFD8]"
                    >
                      All Engagement Rings
                    </Link>
                    {US_ENGAGEMENT_STYLES.map((style) => (
                      <Link
                        key={style.slug}
                        href={`/shop?setting_style=${style.slug}`}
                        onClick={() => setIsEngagementOpen(false)}
                        className="block px-4 py-2 text-[11px] font-medium tracking-wider text-[#3A2D27] hover:bg-[#F5EFEB] hover:text-[#CFA886] transition-colors uppercase"
                      >
                        {style.name}
                      </Link>
                    ))}
                    <div className="border-t border-[#E8DFD8] mt-1 pt-1">
                      <Link
                        href="/size-guide"
                        onClick={() => setIsEngagementOpen(false)}
                        className="block px-4 py-2 text-[11px] font-medium tracking-wider text-[#3A2D27]/80 hover:bg-[#F5EFEB] hover:text-[#CFA886] transition-colors uppercase"
                      >
                        US Size Guide
                      </Link>
                      <Link
                        href="/certificate"
                        onClick={() => setIsEngagementOpen(false)}
                        className="block px-4 py-2 text-[11px] font-medium tracking-wider text-[#3A2D27]/80 hover:bg-[#F5EFEB] hover:text-[#CFA886] transition-colors uppercase"
                      >
                        IGI &amp; GIA Certification
                      </Link>
                    </div>
                    <Link
                      href="/custom-order"
                      onClick={() => setIsEngagementOpen(false)}
                      className="block px-4 py-2.5 text-[11px] font-semibold tracking-widest text-[#CFA886] hover:bg-[#F5EFEB] transition-colors uppercase border-t border-[#E8DFD8]"
                    >
                      Design Your Own &rarr;
                    </Link>
                  </div>
                </div>
              </div>

              {/* 3. Gifts For Her */}
              <Link href="/shop" className={linkClass}>
                Gifts For Her
              </Link>

              {/* 4. Custom Design */}
              <Link href="/custom-order" className={linkClass}>
                Custom Design
              </Link>

              {/* 5. Discover Dropdown */}
              <div
                onMouseEnter={() => openMenu(setIsStoryOpen, storyTimeoutRef)}
                onMouseLeave={() => closeMenu(setIsStoryOpen, storyTimeoutRef)}
                className="relative py-2"
              >
                <button
                  onClick={() => setIsStoryOpen((prev) => !prev)}
                  className={`${linkClass} ${isStoryOpen ? "text-[#CFA886]" : ""} flex items-center gap-1`}
                >
                  Discover
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-300 ${isStoryOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className={`absolute left-0 top-full mt-0 w-64 bg-[#FDFCFB] border border-[#E8DFD8] shadow-lg transition-all duration-200 z-50 ${
                    isStoryOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1"
                  }`}
                >
                  <div className="py-2 divide-y divide-[#E8DFD8]">
                    {DISCOVER_GROUPS.map((group) => (
                      <div key={group.heading} className="py-2 first:pt-1 last:pb-1">
                        <p className="px-4 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#9E7652] uppercase">
                          {group.heading}
                        </p>
                        {group.links.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsStoryOpen(false)}
                            className="block px-4 py-2 text-[11px] font-medium tracking-wider text-[#3A2D27] hover:bg-[#F5EFEB] hover:text-[#CFA886] transition-colors uppercase"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 6. Contact */}
              <Link href="/contact" className={linkClass}>
                Contact
              </Link>
            </nav>
          </div>

          {/* CENTER ZONE: Centered Luxury Brand Logo (Layout A) */}
          <Link
            href="/"
            className="group flex flex-col items-center justify-center text-center shrink-0 mx-auto"
          >
            <span className={`font-serif text-[16px] sm:text-[18px] lg:text-[17px] xl:text-[20px] font-normal tracking-[0.22em] ${navForeground} uppercase leading-[1.15] transition-colors duration-300 group-hover:text-[#CFA886]`}>
              Blush &amp;
              <span className="block">Brilliance</span>
            </span>
          </Link>

          {/* RIGHT ZONE: Search, Wishlist, Account, Bag */}
          <div className="flex items-center justify-end space-x-1.5 sm:space-x-3 xl:space-x-4 shrink-0">
            {/* Desktop Search Trigger Pill (Hidden < lg) */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className={`hidden xl:flex items-center gap-2 px-3.5 py-1.5 rounded-full border transition-all duration-300 text-[11px] font-inter tracking-wider ${
                isTransparent
                  ? "border-[#FDFCFB]/35 bg-[#211814]/35 text-[#FDFCFB]/90 hover:border-[#CFA886] hover:text-[#FDFCFB]"
                  : "border-[#3A2D27]/20 bg-[#FDFCFB]/70 text-[#3A2D27]/70 hover:border-[#CFA886] hover:text-[#3A2D27]"
              }`}
              aria-label="Search jewelry"
            >
              <Search className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>Search</span>
            </button>

            {/* Compact Desktop Search Icon (lg only) */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className={`hidden lg:inline-flex xl:hidden p-2 ${navForeground} hover:text-[#CFA886] transition-colors duration-300`}
              aria-label="Search"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.5]" />
            </button>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className={`p-2 ${navForeground} hover:text-[#CFA886] transition-colors duration-300 flex items-center`}
            >
              <Heart className="w-[18px] h-[18px] stroke-[1.5]" />
            </Link>

            <Link
              href={accountLink}
              className={`p-2 ${navForeground} hover:text-[#CFA886] transition-colors duration-300 hidden sm:flex items-center`}
              aria-label="Account"
            >
              <User className="w-[18px] h-[18px] stroke-[1.5]" />
            </Link>

            <button
              type="button"
              onClick={openCart}
              className={`p-2 ${navForeground} hover:text-[#CFA886] transition-colors duration-300 flex items-center relative`}
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.5]" />
              {totalCount > 0 && (
                <span className="absolute top-0.5 right-0.5 w-[16px] h-[16px] bg-[#CFA886] text-white text-[10px] font-medium font-inter rounded-full flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#3A2D27]/40 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Slide-out Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="fixed top-0 left-0 w-[300px] h-dvh bg-[#FDFCFB] p-6 shadow-2xl flex flex-col justify-between z-50 lg:hidden border-r border-[#E8DFD8]">
          <div>
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-[#E8DFD8]">
              <span className="font-serif text-[16px] font-normal tracking-[0.18em] text-[#3A2D27] uppercase leading-tight">
                Blush &amp; Brilliance
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 text-[#3A2D27] hover:text-[#CFA886]"
                aria-label="Close menu"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            <div className="flex flex-col space-y-5 overflow-y-auto max-h-[calc(100dvh-180px)] pr-2">
              {/* Mobile 1: Fine Jewelry */}
              <div className="space-y-2">
                <button
                  onClick={() =>
                    setOpenMobileSection(openMobileSection === "jewelry" ? null : "jewelry")
                  }
                  className="w-full flex items-center justify-between text-[12px] font-semibold tracking-widest text-[#3A2D27] hover:text-[#CFA886] transition-colors uppercase focus:outline-none"
                >
                  <span>Fine Jewelry</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#CFA886] transition-transform duration-200 ${
                      openMobileSection === "jewelry" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openMobileSection === "jewelry" && (
                  <div className="pl-3 flex flex-col space-y-3 border-l border-[#E8DFD8] mt-2">
                    {/* Categories */}
                    <button
                      onClick={() =>
                        setOpenMobileSub(openMobileSub === "categories" ? null : "categories")
                      }
                      className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest text-[#3A2D27]/70"
                    >
                      <span>By Category</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform ${
                          openMobileSub === "categories" ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openMobileSub === "categories" && (
                      <div className="pl-3 flex flex-col space-y-2">
                        {US_NAV_CATEGORIES.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={`/shop?category=${cat.slug}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-[12px] text-[#3A2D27] hover:text-[#CFA886]"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    )}

                    {/* Collections */}
                    <button
                      onClick={() =>
                        setOpenMobileSub(openMobileSub === "collections" ? null : "collections")
                      }
                      className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest text-[#3A2D27]/70"
                    >
                      <span>By Collection</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform ${
                          openMobileSub === "collections" ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openMobileSub === "collections" && (
                      <div className="pl-3 flex flex-col space-y-2">
                        {collections.map((col) => (
                          <Link
                            key={col.id}
                            href={`/shop?collection=${col.slug}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-[12px] text-[#3A2D27] hover:text-[#CFA886]"
                          >
                            {col.name}
                          </Link>
                        ))}
                      </div>
                    )}

                    {/* Metals */}
                    <button
                      onClick={() =>
                        setOpenMobileSub(openMobileSub === "metals" ? null : "metals")
                      }
                      className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest text-[#3A2D27]/70"
                    >
                      <span>By Precious Metal</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform ${
                          openMobileSub === "metals" ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openMobileSub === "metals" && (
                      <div className="pl-3 flex flex-col space-y-2">
                        {US_METALS.map((metal) => (
                          <Link
                            key={metal.label}
                            href={`/shop?${metal.query}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-[12px] text-[#3A2D27] hover:text-[#CFA886]"
                          >
                            {metal.label}
                          </Link>
                        ))}
                      </div>
                    )}

                    <Link
                      href="/shop"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-[11px] font-semibold uppercase tracking-widest text-[#CFA886]"
                    >
                      Shop All Jewelry &rarr;
                    </Link>
                  </div>
                )}
              </div>

              {/* Mobile 2: Engagement */}
              <div className="space-y-2">
                <button
                  onClick={() =>
                    setOpenMobileSection(openMobileSection === "engagement" ? null : "engagement")
                  }
                  className="w-full flex items-center justify-between text-[12px] font-semibold tracking-widest text-[#3A2D27] hover:text-[#CFA886] transition-colors uppercase focus:outline-none"
                >
                  <span>Engagement</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#CFA886] transition-transform duration-200 ${
                      openMobileSection === "engagement" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openMobileSection === "engagement" && (
                  <div className="pl-3 flex flex-col space-y-2.5 border-l border-[#E8DFD8] mt-2">
                    <Link
                      href="/shop?category=rings"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-[12px] font-medium text-[#3A2D27] hover:text-[#CFA886]"
                    >
                      All Engagement Rings
                    </Link>
                    {US_ENGAGEMENT_STYLES.map((style) => (
                      <Link
                        key={style.slug}
                        href={`/shop?setting_style=${style.slug}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-[12px] text-[#3A2D27]/80 hover:text-[#CFA886]"
                      >
                        {style.name}
                      </Link>
                    ))}
                    <div className="pt-2 mt-1 border-t border-[#E8DFD8]/70 flex flex-col space-y-2">
                      <Link
                        href="/size-guide"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-[12px] font-medium text-[#3A2D27] hover:text-[#CFA886]"
                      >
                        US Size Guide
                      </Link>
                      <Link
                        href="/certificate"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-[12px] font-medium text-[#3A2D27] hover:text-[#CFA886]"
                      >
                        IGI &amp; GIA Certification
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile 3: Gifts For Her */}
              <Link
                href="/shop"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[12px] font-semibold tracking-widest text-[#3A2D27] hover:text-[#CFA886] uppercase"
              >
                Gifts For Her
              </Link>

              {/* Mobile 4: Custom Design */}
              <Link
                href="/custom-order"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[12px] font-semibold tracking-widest text-[#3A2D27] hover:text-[#CFA886] uppercase"
              >
                Custom Design
              </Link>

              {/* Mobile 5: Discover */}
              <div className="space-y-2">
                <button
                  onClick={() =>
                    setOpenMobileSection(openMobileSection === "story" ? null : "story")
                  }
                  className="w-full flex items-center justify-between text-[12px] font-semibold tracking-widest text-[#3A2D27] hover:text-[#CFA886] transition-colors uppercase focus:outline-none"
                >
                  <span>Discover</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#CFA886] transition-transform duration-200 ${
                      openMobileSection === "story" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openMobileSection === "story" && (
                  <div className="pl-3 flex flex-col space-y-3 border-l border-[#E8DFD8] mt-2">
                    {DISCOVER_GROUPS.map((group) => (
                      <div key={group.heading} className="flex flex-col space-y-2">
                        <span className="text-[10px] font-semibold tracking-[0.16em] text-[#9E7652] uppercase">
                          {group.heading}
                        </span>
                        {group.links.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-[12px] text-[#3A2D27]/80 hover:text-[#CFA886]"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile 6: Contact */}
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[12px] font-semibold tracking-widest text-[#3A2D27] hover:text-[#CFA886] uppercase"
              >
                Contact
              </Link>

              {/* Mobile Account */}
              <Link
                href={accountLink}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[12px] font-semibold tracking-widest text-[#3A2D27] hover:text-[#CFA886] uppercase border-t border-[#E8DFD8] pt-4"
              >
                Account
              </Link>
            </div>
          </div>

          <div className="border-t border-[#E8DFD8] pt-4 text-center">
            <p className="text-[10px] tracking-wider text-[#3A2D27]/50 uppercase">
              &copy; Blush &amp; Brilliance {new Date().getFullYear()}
            </p>
          </div>
        </div>
      )}

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartDrawer />
    </>
  );
}
