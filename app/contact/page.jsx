"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Check,
  Package,
  ShieldCheck,
  RefreshCw,
  MessageCircle,
} from "lucide-react";

const INQUIRY_TOPICS = [
  "Order & Shipping Status",
  "Diamond & Ring Consultation",
  "30-Day Return or Exchange",
  "Resizing & Lifetime Warranty",
  "Custom Bespoke Design",
  "General Inquiry",
];

const ORDER_RELATED_TOPICS = new Set([
  "Order & Shipping Status",
  "30-Day Return or Exchange",
  "Resizing & Lifetime Warranty",
]);

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "Diamond & Ring Consultation",
    orderNumber: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  useEffect(() => {
    document.title = "Contact Concierge | Blush & Brilliance";
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "topic" && !ORDER_RELATED_TOPICS.has(value) ? { orderNumber: "" } : {}),
    }));
    if (submitError) setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.message.trim()
    ) {
      setSubmitError("Please fill in your name, email, phone number, and message.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Unable to send your message right now.");
      }

      setSubmittedEmail(formData.email.trim());
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        topic: "Diamond & Ring Consultation",
        orderNumber: "",
        message: "",
      });
    } catch (err) {
      console.error("Error submitting contact form:", err);
      setSubmitError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const showOrderField = ORDER_RELATED_TOPICS.has(formData.topic);

  const inputClass =
    "w-full bg-white border border-[#E8DFD8] hover:border-[#CFA886]/80 focus:border-[#3A2D27] px-3.5 py-3 text-[14.5px] font-inter text-[#3A2D27] placeholder-[#3A2D27]/40 focus:outline-none transition-colors rounded-sm";
  const labelClass =
    "block font-inter font-semibold text-[11px] text-[#3A2D27] uppercase tracking-[1.5px] mb-2";

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#3A2D27]">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Header */}
        <section className="w-full bg-[#3A2D27] py-14 sm:py-20 text-center px-4">
          <div className="max-w-3xl mx-auto">
            <span className="font-inter text-[11px] uppercase tracking-[2.5px] text-[#CFA886] block mb-3">
              Client Care &amp; Gemological Concierge
            </span>
            <h1 className="font-cormorant italic text-[40px] sm:text-[52px] text-white leading-tight font-normal">
              Contact Us
            </h1>
            <p className="font-inter text-[14px] sm:text-[15px] text-[#E8DFD8] tracking-[0.02em] mt-3 font-light max-w-xl mx-auto leading-relaxed">
              Questions about an engagement ring, US FedEx&reg; delivery, resizing, or a custom commission? Our jewelry specialists reply within 24 hours.
            </p>
          </div>
        </section>

        {/* Quick Self-Service Support Cards Strip */}
        <section className="bg-white border-b border-[#E8DFD8] py-8 sm:py-10 px-4 sm:px-6 lg:px-10">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              href="/track-order"
              className="group bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] rounded-sm p-5 flex items-start gap-4 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-[#F5EFEB] flex items-center justify-center shrink-0">
                <Package className="w-4 h-4 text-[#CFA886]" />
              </div>
              <div>
                <h2 className="font-cormorant text-[21px] text-[#3A2D27] group-hover:text-[#CFA886] transition-colors">
                  Track Your Order
                </h2>
                <p className="font-inter text-[12.5px] text-[#3A2D27]/70 font-light mt-0.5">
                  Check live FedEx&reg; status using your `BLUSH-...` order number.
                </p>
              </div>
            </Link>

            <Link
              href="/shipping-warranty"
              className="group bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] rounded-sm p-5 flex items-start gap-4 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-[#F5EFEB] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#CFA886]" />
              </div>
              <div>
                <h2 className="font-cormorant text-[21px] text-[#3A2D27] group-hover:text-[#CFA886] transition-colors">
                  US Shipping &amp; Warranty
                </h2>
                <p className="font-inter text-[12.5px] text-[#3A2D27]/70 font-light mt-0.5">
                  Insured 50-state FedEx&reg; delivery, resizing &amp; Lifetime Warranty.
                </p>
              </div>
            </Link>

            <Link
              href="/return-refund-policy"
              className="group bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] rounded-sm p-5 flex items-start gap-4 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-[#F5EFEB] flex items-center justify-center shrink-0">
                <RefreshCw className="w-4 h-4 text-[#CFA886]" />
              </div>
              <div>
                <h2 className="font-cormorant text-[21px] text-[#3A2D27] group-hover:text-[#CFA886] transition-colors">
                  30-Day Free Returns
                </h2>
                <p className="font-inter text-[12.5px] text-[#3A2D27]/70 font-light mt-0.5">
                  Request an RMA &amp; prepaid insured US return label effortlessly.
                </p>
              </div>
            </Link>
          </div>
        </section>

        {/* Main Two-Column Section */}
        <section className="bg-[#F5EFEB]/75 py-12 sm:py-16 px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[440px_1fr] xl:grid-cols-[500px_1fr] gap-8 xl:gap-12 items-start">
            {/* Left Column: Studio Info + WhatsApp + Google Map */}
            <div className="space-y-6">
              <div className="bg-white border border-[#E8DFD8] rounded-sm p-6 sm:p-8 space-y-5 shadow-xs">
                <div>
                  <span className="font-inter text-[10px] font-semibold uppercase tracking-[2px] text-[#CFA886] block mb-1.5">
                    Workshop &amp; Client Desk
                  </span>
                  <h2 className="font-cormorant text-[28px] text-[#3A2D27] font-normal">
                    Get in Touch
                  </h2>
                </div>

                <div className="space-y-4 border-t border-[#E8DFD8] pt-5">
                  <div className="flex items-start gap-3.5 text-[14px] font-inter text-[#3A2D27] leading-relaxed">
                    <MapPin className="w-4 h-4 text-[#CFA886] shrink-0 mt-1" />
                    <span>
                      Princess Plaza, Mini Bazar, 9th Floor, Office 905, Surat, Gujarat 395003
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5 text-[14px] font-inter text-[#3A2D27]">
                    <Phone className="w-4 h-4 text-[#CFA886] shrink-0" />
                    <a
                      href="tel:+919023454014"
                      className="hover:text-[#CFA886] transition-colors font-medium"
                    >
                      +91 90234 54014
                    </a>
                  </div>

                  <div className="flex items-center gap-3.5 text-[14px] font-inter text-[#3A2D27]">
                    <Mail className="w-4 h-4 text-[#CFA886] shrink-0" />
                    <a
                      href="mailto:verifytatvaan@gmail.com"
                      className="hover:text-[#CFA886] transition-colors"
                    >
                      verifytatvaan@gmail.com
                    </a>
                  </div>

                  <div className="flex items-start gap-3.5 text-[13.5px] font-inter text-[#3A2D27]/85 leading-relaxed">
                    <Clock className="w-4 h-4 text-[#CFA886] shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-medium text-[#3A2D27]">
                        Studio Hours: Mon &ndash; Sat, 10:00 AM &ndash; 7:00 PM IST
                      </span>
                      <span className="block text-[12px] text-[#3A2D27]/65 mt-0.5">
                        US Email &amp; Concierge Support replies within 24 hours
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="https://wa.me/919023454014?text=Hello%20Blush%20%26%20Brilliance%2C%20I%20have%20an%20inquiry"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 bg-[#25D366] hover:bg-[#20ba56] text-white font-inter font-medium text-[11px] tracking-[1.6px] uppercase flex items-center justify-center gap-2 transition-colors rounded-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Google Map */}
              <div className="bg-white border border-[#E8DFD8] rounded-sm p-2 shadow-xs">
                <iframe
                  src="https://www.google.com/maps?q=Mini+Bazar+Surat+Gujarat&output=embed"
                  width="100%"
                  height="320"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Blush & Brilliance Studio Location Map"
                  className="w-full h-[280px] sm:h-[320px] rounded-xs"
                />
              </div>
            </div>

            {/* Right Column: Concierge Message Form */}
            <div className="bg-white border border-[#E8DFD8] rounded-sm p-6 sm:p-10 shadow-xs">
              {submitted ? (
                <div className="text-center flex flex-col items-center py-10 px-2 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#F5EFEB] border border-[#E8DFD8] flex items-center justify-center text-[#CFA886] mb-6">
                    <Check className="w-8 h-8 stroke-[2.2]" />
                  </div>
                  <h2 className="font-cormorant text-[34px] text-[#3A2D27] font-normal mb-3">
                    Message Received
                  </h2>
                  <p className="font-inter text-[15px] text-[#3A2D27]/80 leading-relaxed font-light mb-8 max-w-md">
                    Thank you! We&apos;ve sent a confirmation copy to{" "}
                    <strong className="font-semibold text-[#3A2D27]">{submittedEmail}</strong>. Our specialist will respond within 24 hours.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="flex-1 py-3.5 border border-[#3A2D27]/30 hover:border-[#3A2D27] font-inter text-[11px] font-medium uppercase tracking-[1.6px] text-[#3A2D27] transition-colors rounded-sm"
                    >
                      Send Another
                    </button>
                    <Link
                      href="/shop"
                      className="flex-1 py-3.5 bg-[#3A2D27] hover:bg-[#CFA886] hover:text-[#211814] font-inter text-[11px] font-medium uppercase tracking-[1.6px] text-white text-center transition-colors rounded-sm"
                    >
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-[#E8DFD8] pb-4">
                    <h2 className="font-cormorant text-[28px] sm:text-[32px] text-[#3A2D27] font-normal">
                      Send Us a Message
                    </h2>
                    <p className="font-inter text-[13px] text-[#3A2D27]/65 font-light mt-1">
                      Select a topic below so our team can assist you faster.
                    </p>
                  </div>

                  {submitError && (
                    <div className="p-3.5 bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] font-inter text-[13px] rounded-sm">
                      {submitError}
                    </div>
                  )}

                  {/* Inquiry Topic */}
                  <div>
                    <label htmlFor="topic" className={labelClass}>
                      How Can We Help? <span className="text-[#CFA886]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="topic"
                        name="topic"
                        value={formData.topic}
                        onChange={handleInputChange}
                        className={`${inputClass} appearance-none cursor-pointer pr-10`}
                      >
                        {INQUIRY_TOPICS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-[#3A2D27]/70">
                        <svg className="fill-current h-4 w-4" viewBox="0 0 20 20">
                          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Conditional Order Number */}
                  {showOrderField && (
                    <div>
                      <label htmlFor="orderNumber" className={labelClass}>
                        Order Number <span className="text-[#3A2D27]/50 lowercase tracking-normal font-normal">(optional)</span>
                      </label>
                      <input
                        type="text"
                        id="orderNumber"
                        name="orderNumber"
                        value={formData.orderNumber}
                        onChange={handleInputChange}
                        placeholder="e.g. BLUSH-2026-441262"
                        className={inputClass}
                      />
                    </div>
                  )}

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className={labelClass}>
                        Full Name <span className="text-[#CFA886]">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Hannah Carter"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Email Address <span className="text-[#CFA886]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="name@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className={labelClass}>
                      Phone Number <span className="text-[#CFA886]">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="(555) 234-5678"
                      className={inputClass}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Message <span className="text-[#CFA886]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us how our team can assist you..."
                      className={`${inputClass} resize-y`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-[52px] bg-[#3A2D27] hover:bg-[#CFA886] hover:text-[#211814] text-white text-[12px] font-inter font-medium tracking-[2px] uppercase transition-colors rounded-sm cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "SENDING MESSAGE..." : "SEND MESSAGE"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
