"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Mail, Clock, MessageCircle, ArrowRight, Check } from "lucide-react";

const PAYMENT_BADGES = ["VISA", "MASTERCARD", "AMEX", "DISCOVER", "FEDEX® INSURED"];

export default function Footer() {
  const [isShopFooterOpen, setIsShopFooterOpen] = useState(false);
  const [isHelpFooterOpen, setIsHelpFooterOpen] = useState(false);
  const [isLearnFooterOpen, setIsLearnFooterOpen] = useState(false);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setNewsletterError("");
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError("Please enter a valid email address.");
      return;
    }

    setIsSubscribing(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Subscription failed.");
      }
      setSubscribed(true);
      setNewsletterEmail("");
    } catch (err) {
      setNewsletterError(err.message || "Unable to subscribe right now.");
    } finally {
      setIsSubscribing(false);
    }
  };

  const footerLinkClass =
    "text-[13px] font-inter font-light text-[#E8DFD8]/75 hover:text-[#CFA886] transition-colors duration-200 inline-block";

  return (
    <footer className="w-full bg-[#3A2D27] text-[#E8DFD8] border-t border-[#CFA886]/30 pt-14 sm:pt-16 pb-10 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
      <div className="max-w-[1680px] mx-auto">
        {/* Top 5-Column Luxury Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.45fr_0.9fr_1fr_1fr_1.15fr] gap-8 lg:gap-6 xl:gap-10 pb-12 sm:pb-14">
          {/* Column 0: Brand + VIP Newsletter + Social Icons */}
          <div className="md:col-span-2 lg:col-span-1 space-y-5">
            <div>
              <Link
                href="/"
                className="font-serif text-[21px] sm:text-[23px] tracking-[0.22em] text-[#FDFCFB] uppercase font-normal inline-block"
              >
                Blush &amp; Brilliance
              </Link>
              <p className="font-inter text-[13px] font-light text-[#E8DFD8]/75 max-w-[300px] leading-relaxed mt-2.5">
                Ethically grown, IGI &amp; GIA certified lab-diamond fine jewelry crafted in solid 14K, 18K Gold &amp; 950 Platinum.
              </p>
            </div>

            {/* VIP Newsletter Box */}
            <div className="max-w-[340px]">
              <p className="font-inter text-[10.5px] font-semibold uppercase tracking-[1.8px] text-[#CFA886] mb-2">
                Join Our Private Circle
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2.5 bg-[#2A201C] border border-[#CFA886]/50 px-4 py-3 rounded-sm text-[12.5px] font-inter text-[#FDFCFB]">
                  <Check className="w-4 h-4 text-[#CFA886] shrink-0" />
                  <span>Welcome to Blush &amp; Brilliance! Check your inbox soon.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <div className="flex items-stretch">
                    <label htmlFor="footer-newsletter" className="sr-only">
                      Email address for VIP updates
                    </label>
                    <input
                      id="footer-newsletter"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterError) setNewsletterError("");
                      }}
                      placeholder="Enter email for private releases"
                      className="flex-1 min-w-0 bg-[#2A201C] border border-[#E8DFD8]/25 focus:border-[#CFA886] px-3.5 py-2.5 text-[13px] font-inter text-[#FDFCFB] placeholder-[#E8DFD8]/45 focus:outline-none rounded-l-sm transition-colors"
                    />
                    <button
                      type="submit"
                      disabled={isSubscribing}
                      className="px-4 bg-[#CFA886] hover:bg-[#FDFCFB] text-[#211814] font-inter font-semibold text-[11px] uppercase tracking-[1.5px] transition-colors rounded-r-sm shrink-0 disabled:opacity-70"
                    >
                      {isSubscribing ? "..." : "Join"}
                    </button>
                  </div>
                  {newsletterError && (
                    <p className="font-inter text-[11.5px] text-[#FCA5A5]">{newsletterError}</p>
                  )}
                </form>
              )}
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com/tatvaanjewels?igsh=dW5iczZ5eGhtZmxm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-[#E8DFD8]/20 hover:border-[#CFA886] hover:text-[#CFA886] flex items-center justify-center text-[#E8DFD8]/80 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </a>
              <a
                href="https://pin.it/7gbKsoU5A"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="w-9 h-9 rounded-full border border-[#E8DFD8]/20 hover:border-[#CFA886] hover:text-[#CFA886] flex items-center justify-center text-[#E8DFD8]/80 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.24 2C6.98 2 2.75 6.22 2.75 11.49c0 4.04 2.5 7.51 6.06 8.92-.08-.75-.15-1.9.03-2.72l1.6-6.79s-.4-.82-.4-2.02c0-1.9 1.1-3.31 2.47-3.31 1.16 0 1.72.87 1.72 1.92 0 1.17-.74 2.92-1.13 4.54-.32 1.36.68 2.47 2.02 2.47 2.43 0 4.3-2.56 4.3-6.25 0-3.27-2.35-5.55-5.7-5.55-3.89 0-6.17 2.92-6.17 5.93 0 1.17.45 2.43 1.02 3.12.11.13.13.25.09.4l-.38 1.55c-.06.26-.2.32-.47.2-1.77-.82-2.88-3.41-2.88-5.49 0-4.47 3.25-8.58 9.37-8.58 4.92 0 8.74 3.51 8.74 8.19 0 4.89-3.08 8.83-7.36 8.83-1.44 0-2.79-.75-3.25-1.63l-.88 3.37c-.32 1.23-1.18 2.77-1.76 3.71A9.74 9.74 0 0 0 12.25 22c5.27 0 9.5-4.23 9.5-9.5C21.75 6.22 17.51 2 12.24 2z" />
                </svg>
              </a>
              <a
                href="https://youtube.com/@tatvaanjewels?si=x417XQXVrgs9hdwp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-[#E8DFD8]/20 hover:border-[#CFA886] hover:text-[#CFA886] flex items-center justify-center text-[#E8DFD8]/80 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/share/1DC136rNr1/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-[#E8DFD8]/20 hover:border-[#CFA886] hover:text-[#CFA886] flex items-center justify-center text-[#E8DFD8]/80 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://wa.me/15550148920?text=Hello%20Blush%20%26%20Brilliance"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-[#E8DFD8]/20 hover:border-[#CFA886] hover:text-[#CFA886] flex items-center justify-center text-[#E8DFD8]/80 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 1: Shop */}
          <div className="border-t border-[#E8DFD8]/15 md:border-none pt-4 md:pt-0">
            <button
              type="button"
              onClick={() => setIsShopFooterOpen(!isShopFooterOpen)}
              className="md:hidden w-full flex justify-between items-center font-serif text-[14px] tracking-widest text-[#FDFCFB] uppercase mb-3 font-medium focus:outline-none"
            >
              <span>Shop</span>
              <ChevronDown
                className={`w-4 h-4 text-[#CFA886] transition-transform duration-300 ${
                  isShopFooterOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <h3 className="hidden md:block font-inter text-[11px] tracking-[2px] text-[#CFA886] uppercase mb-5 font-semibold">
              Shop
            </h3>
            <ul className={`space-y-2.5 ${isShopFooterOpen ? "block pb-2" : "hidden"} md:block`}>
              <li>
                <Link href="/shop" className={footerLinkClass}>
                  All Fine Jewelry
                </Link>
              </li>
              <li>
                <Link href="/shop?category=rings" className={footerLinkClass}>
                  Engagement Rings
                </Link>
              </li>
              <li>
                <Link href="/shop?category=sets" className={footerLinkClass}>
                  Bridal Ring Sets
                </Link>
              </li>
              <li>
                <Link href="/shop?category=earrings" className={footerLinkClass}>
                  Diamond Earrings
                </Link>
              </li>
              <li>
                <Link href="/shop?category=necklaces" className={footerLinkClass}>
                  Necklaces
                </Link>
              </li>
              <li>
                <Link href="/shop?category=pendants" className={footerLinkClass}>
                  Pendants
                </Link>
              </li>
              <li>
                <Link href="/shop?category=bracelets" className={footerLinkClass}>
                  Tennis Bracelets
                </Link>
              </li>
              <li>
                <Link href="/custom-order" className={footerLinkClass}>
                  Custom Design
                </Link>
              </li>
              <li>
                <Link href="/offers" className={footerLinkClass}>
                  Limited Offers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Customer Care */}
          <div className="border-t border-[#E8DFD8]/15 md:border-none pt-4 md:pt-0">
            <button
              type="button"
              onClick={() => setIsHelpFooterOpen(!isHelpFooterOpen)}
              className="md:hidden w-full flex justify-between items-center font-serif text-[14px] tracking-widest text-[#FDFCFB] uppercase mb-3 font-medium focus:outline-none"
            >
              <span>Customer Care</span>
              <ChevronDown
                className={`w-4 h-4 text-[#CFA886] transition-transform duration-300 ${
                  isHelpFooterOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <h3 className="hidden md:block font-inter text-[11px] tracking-[2px] text-[#CFA886] uppercase mb-5 font-semibold">
              Customer Care
            </h3>
            <ul className={`space-y-2.5 ${isHelpFooterOpen ? "block pb-2" : "hidden"} md:block`}>
              <li>
                <Link href="/track-order" className={footerLinkClass}>
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="/shipping-warranty" className={footerLinkClass}>
                  Shipping &amp; Lifetime Warranty
                </Link>
              </li>
              <li>
                <Link href="/return-refund-policy" className={footerLinkClass}>
                  30-Day Free Returns
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className={footerLinkClass}>
                  US Ring &amp; Size Guide
                </Link>
              </li>
              <li>
                <Link href="/care" className={footerLinkClass}>
                  Jewelry Care
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className={footerLinkClass}>
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/faq" className={footerLinkClass}>
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Discover */}
          <div className="border-t border-[#E8DFD8]/15 md:border-none pt-4 md:pt-0">
            <button
              type="button"
              onClick={() => setIsLearnFooterOpen(!isLearnFooterOpen)}
              className="md:hidden w-full flex justify-between items-center font-serif text-[14px] tracking-widest text-[#FDFCFB] uppercase mb-3 font-medium focus:outline-none"
            >
              <span>Discover</span>
              <ChevronDown
                className={`w-4 h-4 text-[#CFA886] transition-transform duration-300 ${
                  isLearnFooterOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <h3 className="hidden md:block font-inter text-[11px] tracking-[2px] text-[#CFA886] uppercase mb-5 font-semibold">
              Discover
            </h3>
            <ul className={`space-y-2.5 ${isLearnFooterOpen ? "block pb-2" : "hidden"} md:block`}>
              <li>
                <Link href="/about" className={footerLinkClass}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/why-lab-grown" className={footerLinkClass}>
                  Why Lab-Grown
                </Link>
              </li>
              <li>
                <Link href="/our-craft" className={footerLinkClass}>
                  Our Craft
                </Link>
              </li>
              <li>
                <Link href="/learn" className={footerLinkClass}>
                  Diamond &amp; Metal Guide
                </Link>
              </li>
              <li>
                <Link href="/certificate" className={footerLinkClass}>
                  IGI &amp; GIA Reports
                </Link>
              </li>
              <li>
                <Link href="/blog" className={footerLinkClass}>
                  Journal &amp; Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Client Concierge */}
          <div className="border-t border-[#E8DFD8]/15 md:border-none pt-4 md:pt-0">
            <button
              type="button"
              onClick={() => setIsConciergeOpen(!isConciergeOpen)}
              className="md:hidden w-full flex justify-between items-center font-serif text-[14px] tracking-widest text-[#FDFCFB] uppercase mb-3 font-medium focus:outline-none"
            >
              <span>Client Concierge</span>
              <ChevronDown
                className={`w-4 h-4 text-[#CFA886] transition-transform duration-300 ${
                  isConciergeOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <h3 className="hidden md:block font-inter text-[11px] tracking-[2px] text-[#CFA886] uppercase mb-5 font-semibold">
              Client Concierge
            </h3>
            <div className={`space-y-3 ${isConciergeOpen ? "block pb-2" : "hidden"} md:block`}>
              <a
                href="mailto:concierge@blushandbrilliance.com"
                className="flex items-center gap-2.5 text-[13px] font-inter font-light text-[#E8DFD8]/80 hover:text-[#CFA886] transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#CFA886] shrink-0" />
                <span>concierge@blushandbrilliance.com</span>
              </a>

              <a
                href="https://wa.me/15550148920?text=Hello%20Blush%20%26%20Brilliance"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[13px] font-inter font-light text-[#E8DFD8]/80 hover:text-[#CFA886] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#CFA886] shrink-0" />
                <span>+1 (555) 014-8920 (WhatsApp)</span>
              </a>

              <div className="flex items-start gap-2.5 text-[12.5px] font-inter font-light text-[#E8DFD8]/70 leading-relaxed">
                <Clock className="w-3.5 h-3.5 text-[#CFA886] shrink-0 mt-0.5" />
                <span>Mon&ndash;Sat, 9 AM &ndash; 6 PM EST &bull; Replies &lt; 24 hrs</span>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-[11px] font-inter font-medium uppercase tracking-[1.5px] text-[#CFA886] hover:text-[#FDFCFB] transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/connect"
                  className="text-[11px] font-inter font-medium uppercase tracking-[1.5px] text-[#E8DFD8]/70 hover:text-[#CFA886] transition-colors"
                >
                  Social Hub
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Payment Badges, Copyright & Legal Bar */}
        <div className="border-t border-[#E8DFD8]/15 pt-7 flex flex-col xl:flex-row justify-between items-center gap-5">
          <div className="flex flex-col space-y-1.5 items-center xl:items-start text-center xl:text-left">
            <div className="text-[11px] font-inter font-medium tracking-[1.6px] text-[#E8DFD8]/75 uppercase">
              &copy; {new Date().getFullYear()} Blush &amp; Brilliance. Handcrafted Everyday Luxury. All rights reserved.
            </div>
            <div className="text-[12px] font-inter font-light text-[#CFA886]">
              Complimentary Insured FedEx&reg; US Shipping &bull; 30-Day Free Returns &bull; IGI &amp; GIA Certified
            </div>
          </div>

          {/* US Payment & FedEx Trust Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {PAYMENT_BADGES.map((badge) => (
              <span
                key={badge}
                className="px-2.5 py-1 rounded-xs bg-[#2A201C] border border-[#E8DFD8]/15 font-inter text-[10px] font-medium tracking-[1.2px] text-[#E8DFD8]/85"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <Link
              href="/terms-and-conditions"
              className="text-[10.5px] font-inter font-light text-[#E8DFD8]/70 hover:text-[#CFA886] transition-colors uppercase tracking-[1.5px]"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/return-refund-policy"
              className="text-[10.5px] font-inter font-light text-[#E8DFD8]/70 hover:text-[#CFA886] transition-colors uppercase tracking-[1.5px]"
            >
              Return Policy
            </Link>
            <Link
              href="/privacy-policy"
              className="text-[10.5px] font-inter font-light text-[#E8DFD8]/70 hover:text-[#CFA886] transition-colors uppercase tracking-[1.5px]"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
