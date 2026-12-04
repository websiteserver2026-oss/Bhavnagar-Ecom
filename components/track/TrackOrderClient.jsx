"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
  Package,
  Check,
  Truck,
  ShieldCheck,
  Search,
  Copy,
  ExternalLink,
  Clock,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

const DEMO_ORDER_NUMBER = "BLUSH-2026-441262";
const DEMO_RING_IMG =
  "https://vwnboqjddkaenolrjkwj.supabase.co/storage/v1/object/public/product-images/sample-catalog/p03-white-1.jpg";

const US_FULFILLMENT_TIMELINE = [
  {
    step: "01",
    window: "Day 1",
    title: "Order Confirmed & Gem Match",
    detail:
      "We verify your specifications, reserve your IGI/GIA lab-grown diamond, and queue custom sizing for bench casting.",
  },
  {
    step: "02",
    window: "Days 2 – 7",
    title: "Master Setting & Solid Gold Craft",
    detail:
      "Our goldsmiths cast recycled 14K/18K gold or 950 platinum to your exact US size and hand-set each prong under magnification.",
  },
  {
    step: "03",
    window: "Days 8 – 9",
    title: "10x Quality Release & Dossier Match",
    detail:
      "Finished pieces receive mirror polishing, ultrasonic finishing, and girdle laser-serial matching before velvet boxing.",
  },
  {
    step: "04",
    window: "2 – 3 US Days",
    title: "Insured FedEx® Signature Delivery",
    detail:
      "Your parcel ships insured via FedEx® with signature required upon arrival and discreet outer packaging for surprise gifting.",
  },
];

const STEPS = [
  { key: "placed", label: "Order Placed" },
  { key: "confirmed", label: "Atelier Crafting" },
  { key: "shipped", label: "Shipped Insured" },
  { key: "delivered", label: "Delivered" },
];

function getTimelineIndex(status) {
  if (!status) return 0;
  const s = status.toLowerCase();
  if (s === "placed") return 0;
  if (s === "confirmed" || s === "processing" || s === "crafting") return 1;
  if (s === "shipped" || s === "in_transit") return 2;
  if (s === "delivered") return 3;
  return 0;
}

export default function TrackOrderClient() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("order") || "";

  const [orderNumber, setOrderNumber] = useState(initialParam);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [order, setOrder] = useState(null);
  const [copiedTracking, setCopiedTracking] = useState(false);

  const [userOrders, setUserOrders] = useState([]);
  const [selectedUserOrderId, setSelectedUserOrderId] = useState("");
  const [authLoading, setAuthLoading] = useState(true);

  const lookupOrder = useCallback(async (rawInput) => {
    const trimmedInput = String(rawInput || "").trim();
    if (!trimmedInput) return;

    setLoading(true);
    setOrder(null);

    try {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .ilike("order_number", trimmedInput);

      if (error) {
        console.error("Error querying orders:", error);
      }

      if (data && data.length > 0) {
        setOrder(data[0]);
      } else if (trimmedInput.toUpperCase() === DEMO_ORDER_NUMBER) {
        setOrder({
          id: "sample-demo-order",
          order_number: DEMO_ORDER_NUMBER,
          customer_name: "Hannah Carter",
          customer_email: "concierge@blushandbrilliance.com",
          items: [
            {
              product_id: "sample-1",
              name: "Micro-Pavé Eternity Stackable Band",
              selectedSize: "6",
              selectedColour: "14K White Gold",
              karat: "14K",
              price: 1250,
              quantity: 1,
              image: DEMO_RING_IMG,
            },
          ],
          subtotal: 1250,
          shipping: 0,
          total: 1250,
          shipping_address: {
            address: "600 Congress Ave, Suite 1400",
            city: "Austin",
            state: "TX",
            pincode: "78701",
          },
          courier_name: "FedEx Priority Overnight® (Insured)",
          tracking_number: "7784-2910-4412 (Illustrative Sample)",
          status: "shipped",
          estimated_delivery_date: "2026-07-08T12:00:00+00:00",
          created_at: "2026-06-29T05:37:22.298225+00:00",
        });
      } else {
        setOrder(null);
      }
    } catch (err) {
      console.error("Unexpected search error:", err);
      setOrder(null);
    } finally {
      setSearched(true);
      setLoading(false);
    }
  }, []);

  // Load signed-in customer active orders
  useEffect(() => {
    async function checkAuthAndFetchOrders() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.user) {
          const { data, error } = await supabase
            .from("orders")
            .select("*")
            .eq("customer_id", session.user.id)
            .order("created_at", { ascending: false });

          if (!error && data) {
            const activeOrders = data.filter((o) => {
              const s = (o.status || "").toLowerCase();
              return s !== "delivered" && s !== "cancelled";
            });
            setUserOrders(activeOrders);
            if (activeOrders.length > 0) {
              setSelectedUserOrderId(activeOrders[0].id);
            }
          }
        }
      } catch (err) {
        console.error("Error fetching user orders:", err);
      } finally {
        setAuthLoading(false);
      }
    }

    checkAuthAndFetchOrders();
  }, []);

  // Auto-lookup if ?order= query parameter is present
  useEffect(() => {
    if (initialParam.trim()) {
      setOrderNumber(initialParam.trim());
      lookupOrder(initialParam.trim());
    }
  }, [initialParam, lookupOrder]);

  const handleDropdownTrack = () => {
    if (!selectedUserOrderId) return;
    const selectedOrder = userOrders.find((o) => o.id === selectedUserOrderId);
    if (selectedOrder) {
      setOrder(selectedOrder);
      setOrderNumber(selectedOrder.order_number || "");
      setSearched(true);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    lookupOrder(orderNumber);
  };

  const handlePreviewSample = () => {
    setOrderNumber(DEMO_ORDER_NUMBER);
    lookupOrder(DEMO_ORDER_NUMBER);
  };

  const handleCopyTracking = (val) => {
    if (!val || typeof navigator === "undefined") return;
    navigator.clipboard?.writeText(val);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 2000);
  };

  const formatPrice = (amount) => {
    return "$" + Number(amount || 0).toLocaleString("en-US");
  };

  const formatOrderDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const currentStepIndex = order ? getTimelineIndex(order.status) : 0;
  const isCancelled = order && order.status?.toLowerCase() === "cancelled";

  return (
    <>
      {/* 1. Split Editorial Order Tracker Masthead */}
      <section className="w-full bg-[#F5EFEB] border-b border-[#E8DFD8] py-12 md:py-16 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <Package className="w-4 h-4 text-[#9E7652]" />
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652]">
                Client Order Concierge
              </span>
            </div>
            <h1 className="font-cormorant font-normal text-[40px] sm:text-[52px] text-[#3A2D27] leading-[1.06]">
              Track Your Piece
            </h1>
            <p className="font-inter font-light text-[14px] sm:text-[15px] text-[#3A2D27]/75 mt-2 max-w-xl">
              Follow your order in real time from studio crafting and IGI gemological verification through insured FedEx® signature delivery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 bg-[#FDFCFB] border border-[#E8DFD8] rounded-full px-4 py-2 font-inter text-[11px] text-[#3A2D27]">
              <Truck className="w-3.5 h-3.5 text-[#9E7652]" />
              <span>Insured FedEx® US Shipping</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#FDFCFB] border border-[#E8DFD8] rounded-full px-4 py-2 font-inter text-[11px] text-[#3A2D27]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#9E7652]" />
              <span>Signature Required on Arrival</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Two-Column Lookup & Live Status Canvas */}
      <section className="w-full bg-[#FDFCFB] py-14 md:py-20 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Active Orders + Lookup Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="bg-[#F5EFEB] border border-[#E8DFD8] rounded-[8px] p-6 sm:p-8 shadow-[0_6px_24px_rgba(58,45,39,0.04)]">
              {!authLoading && userOrders.length > 0 && (
                <div className="mb-8 pb-7 border-b border-[#E8DFD8]">
                  <label className="block font-inter font-semibold text-[11px] text-[#9E7652] tracking-[1.8px] uppercase mb-2.5">
                    Your Active Orders
                  </label>
                  <div className="space-y-3">
                    <select
                      value={selectedUserOrderId}
                      onChange={(e) => setSelectedUserOrderId(e.target.value)}
                      aria-label="Select your active order"
                      className="w-full bg-[#FDFCFB] border border-[#E8DFD8] focus:border-[#CFA886] outline-none font-inter text-[14px] text-[#3A2D27] px-4 py-3.5 rounded-[4px]"
                    >
                      {userOrders.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.order_number} ({formatOrderDate(o.created_at)})
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={handleDropdownTrack}
                      className="w-full bg-[#3A2D27] hover:bg-[#4E3D35] text-[#FDFCFB] font-inter font-medium text-[11px] tracking-[1.8px] uppercase py-3.5 px-5 rounded-[2px] transition-colors"
                    >
                      Track Selected Order
                    </button>
                  </div>
                </div>
              )}

              <form onSubmit={handleSearchSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="order-number-input"
                    className="block font-inter font-semibold text-[11px] text-[#3A2D27] tracking-[1.8px] uppercase mb-2"
                  >
                    {userOrders.length > 0 ? "Or Enter Order Number" : "Order Number"}
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#3A2D27]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="order-number-input"
                      type="text"
                      value={orderNumber}
                      onChange={(e) => setOrderNumber(e.target.value)}
                      placeholder={`e.g. ${DEMO_ORDER_NUMBER}`}
                      className="w-full bg-[#FDFCFB] border border-[#E8DFD8] focus:border-[#CFA886] outline-none font-inter text-[14px] text-[#3A2D27] pl-10 pr-4 py-3.5 rounded-[4px]"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#3A2D27] hover:bg-[#4E3D35] text-[#FDFCFB] font-inter font-medium text-[12px] tracking-[1.8px] uppercase py-4 px-6 rounded-[2px] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-t-transparent border-current animate-spin" />
                      <span>Locating Order...</span>
                    </>
                  ) : (
                    <>
                      <span>Track Order</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-5 pt-5 border-t border-[#E8DFD8] flex flex-wrap items-center justify-between gap-2">
                <span className="font-inter text-[12px] text-[#3A2D27]/65">
                  Want to see how tracking looks?
                </span>
                <button
                  type="button"
                  onClick={handlePreviewSample}
                  className="font-inter text-[12px] font-medium text-[#9E7652] hover:underline"
                >
                  Preview Sample ({DEMO_ORDER_NUMBER})
                </button>
              </div>
            </div>

            {/* Quick Support Note */}
            <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[8px] p-5 flex items-start gap-3.5">
              <Clock className="w-4 h-4 text-[#9E7652] shrink-0 mt-0.5" />
              <div className="font-inter text-[12.5px] text-[#3A2D27]/75 leading-relaxed">
                <strong className="font-medium text-[#3A2D27]">Need an address update or signature note?</strong> Reach our concierge within 24 hours of placing your order at{" "}
                <Link href="/contact" className="text-[#9E7652] hover:underline font-medium">
                  Contact Us
                </Link>
                .
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Pre-Search Timeline OR Live Order Status */}
          <div className="lg:col-span-7">
            {/* STATE A — Pre-Search Transparency Guide */}
            {!searched && !loading && (
              <div className="bg-[#F5EFEB]/55 border border-[#E8DFD8] rounded-[8px] p-7 sm:p-10 space-y-8">
                <div>
                  <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#9E7652] block mb-2">
                    What Happens After You Order
                  </span>
                  <h2 className="font-cormorant font-normal text-[32px] sm:text-[38px] text-[#3A2D27] leading-tight">
                    From Our Workbench to Your US Doorstep
                  </h2>
                  <p className="font-inter font-light text-[14px] text-[#3A2D27]/75 mt-2">
                    Every ring, stud, and tennis bracelet is crafted to order in recycled 14K/18K gold and ships via insured courier.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {US_FULFILLMENT_TIMELINE.map((stage) => (
                    <div
                      key={stage.step}
                      className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[6px] p-5"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="font-cormorant italic text-[24px] text-[#CFA886] leading-none">
                          {stage.step}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F5EFEB] border border-[#E8DFD8] font-inter text-[10px] uppercase tracking-[1.2px] text-[#9E7652] font-medium">
                          {stage.window}
                        </span>
                      </div>
                      <h3 className="font-cormorant text-[21px] text-[#3A2D27] font-normal mb-1.5">
                        {stage.title}
                      </h3>
                      <p className="font-inter font-light text-[13px] text-[#3A2D27]/75 leading-relaxed">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STATE B — Order Not Found */}
            {searched && !order && !loading && (
              <div className="bg-[#F5EFEB]/70 border border-[#E8DFD8] rounded-[8px] p-8 sm:p-12 text-center space-y-5">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#FDFCFB] border border-[#CFA886]/50 flex items-center justify-center">
                  <Package className="w-6 h-6 text-[#9E7652] stroke-[1.5]" />
                </div>
                <h2 className="font-cormorant text-[32px] text-[#3A2D27] font-normal">
                  We Couldn&apos;t Locate That Order
                </h2>
                <p className="font-inter font-light text-[14px] text-[#3A2D27]/75 max-w-md mx-auto leading-relaxed">
                  Double-check your confirmation email for the exact order code (for example, <span className="font-medium text-[#3A2D27]">{DEMO_ORDER_NUMBER}</span>) or message our client concierge for immediate lookup.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[11px] tracking-[1.6px] uppercase px-6 py-3.5 rounded-[2px] transition-colors"
                  >
                    Ask Client Concierge
                  </Link>
                  <a
                    href="https://wa.me/15550148920?text=Hello%20Blush%20%26%20Brilliance%2C%20I%20need%20help%20tracking%20my%20order."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[#3A2D27] text-[#3A2D27] hover:bg-[#3A2D27] hover:text-[#FDFCFB] font-inter font-medium text-[11px] tracking-[1.6px] uppercase px-6 py-3.5 rounded-[2px] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp Concierge
                  </a>
                </div>
              </div>
            )}

            {/* STATE C — Order Found */}
            {searched && order && !loading && (
              <div className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-[8px] p-6 sm:p-9 shadow-[0_12px_36px_rgba(58,45,39,0.06)] space-y-8">
                {/* Order Summary Masthead */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E8DFD8]">
                  <div>
                    <span className="font-inter text-[10px] uppercase tracking-[2px] text-[#9E7652] font-semibold">
                      Order Confirmation
                    </span>
                    <h2 className="font-cormorant text-[32px] sm:text-[36px] text-[#3A2D27] leading-tight mt-0.5">
                      {order.order_number}
                    </h2>
                    <p className="font-inter font-light text-[13px] text-[#3A2D27]/70 mt-1">
                      Ordered on <strong className="font-medium text-[#3A2D27]">{formatOrderDate(order.created_at)}</strong> &bull; {order.customer_name}
                    </p>
                  </div>

                  <span
                    className={`self-start sm:self-center px-3.5 py-1.5 rounded-full font-inter text-[11px] font-semibold uppercase tracking-[1.4px] ${
                      isCancelled
                        ? "bg-[#FFF5F5] border border-[#FEB2B2] text-[#9E3B2B]"
                        : "bg-[#F5EFEB] border border-[#CFA886] text-[#3A2D27]"
                    }`}
                  >
                    {isCancelled ? "Cancelled" : STEPS[currentStepIndex]?.label || order.status}
                  </span>
                </div>

                {/* Progress Stepper OR Cancelled Banner */}
                {isCancelled ? (
                  <div className="bg-[#FFF5F5] border border-[#FEB2B2] text-[#9E3B2B] px-6 py-4 rounded-[6px] font-inter text-[13px]">
                    This order has been cancelled. Reach out to our concierge desk if you have any questions about refund timing.
                  </div>
                ) : (
                  <div className="w-full flex items-center justify-between relative pt-2 pb-4 px-1 sm:px-3">
                    {STEPS.map((step, index) => {
                      const isCompleted = index < currentStepIndex;
                      const isCurrent = index === currentStepIndex;
                      const showConnector = index < STEPS.length - 1;
                      const isConnectorGold = index < currentStepIndex;

                      return (
                        <div key={step.key} className="flex-grow flex items-center relative z-10">
                          <div className="flex flex-col items-center mx-auto text-center relative z-20">
                            <div
                              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all ${
                                isCompleted
                                  ? "bg-[#CFA886] text-[#3A2D27]"
                                  : isCurrent
                                  ? "bg-[#3A2D27] text-[#FDFCFB] ring-4 ring-[#3A2D27]/12"
                                  : "bg-[#F5EFEB] border border-[#E8DFD8] text-[#3A2D27]/40"
                              }`}
                            >
                              {isCompleted ? (
                                <Check className="w-4 h-4 stroke-[2.5]" />
                              ) : (
                                <span className="font-inter text-[11px] font-semibold">
                                  {index + 1}
                                </span>
                              )}
                            </div>
                            <span
                              className={`mt-2.5 block font-inter text-[10px] sm:text-[11px] tracking-[0.5px] whitespace-nowrap ${
                                isCompleted
                                  ? "text-[#9E7652] font-medium"
                                  : isCurrent
                                  ? "text-[#3A2D27] font-semibold"
                                  : "text-[#3A2D27]/45 font-light"
                              }`}
                            >
                              {step.label}
                            </span>
                          </div>

                          {showConnector && (
                            <div
                              className={`absolute left-[50%] right-[-50%] top-4 sm:top-[18px] h-[2px] -z-10 ${
                                isConnectorGold ? "bg-[#CFA886]" : "bg-[#E8DFD8]"
                              }`}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Carrier / FedEx Tracking Card (shown when tracking_number or courier_name is set) */}
                {(order.tracking_number || order.courier_name) && !isCancelled && (
                  <div className="bg-[#F5EFEB] border border-[#E8DFD8] rounded-[6px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <Truck className="w-5 h-5 text-[#9E7652] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-inter text-[10px] uppercase tracking-[1.6px] text-[#9E7652] font-semibold">
                          {order.courier_name || "Insured Courier Dispatch"}
                        </p>
                        {order.tracking_number ? (
                          <p className="font-inter font-medium text-[14px] text-[#3A2D27] mt-0.5">
                            Tracking ID: {order.tracking_number}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {order.tracking_number && (
                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopyTracking(order.tracking_number)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-[#FDFCFB] border border-[#E8DFD8] hover:border-[#CFA886] font-inter text-[11px] uppercase tracking-[1.2px] text-[#3A2D27]"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          {copiedTracking ? "Copied" : "Copy"}
                        </button>
                        <a
                          href={`https://www.fedex.com/fedextrack/?trknbr=${encodeURIComponent(
                            order.tracking_number.replace(/\s*\(.*?\)\s*/g, "")
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter text-[11px] uppercase tracking-[1.2px]"
                        >
                          Track on FedEx®
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>
                )}

                {/* Order Items */}
                <div className="border-t border-b border-[#E8DFD8] py-6 space-y-4">
                  <h3 className="font-inter font-semibold text-[11px] uppercase tracking-[1.8px] text-[#9E7652]">
                    Items in This Shipment
                  </h3>

                  <div className="divide-y divide-[#E8DFD8]">
                    {Array.isArray(order.items) &&
                      order.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="py-4 flex items-center justify-between gap-4 font-inter"
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            {item.image && (
                              <div className="w-16 h-16 rounded-[4px] overflow-hidden shrink-0 bg-[#F5EFEB] border border-[#E8DFD8]">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}
                            <div className="min-w-0">
                              <h4 className="font-cormorant text-[20px] text-[#3A2D27] leading-snug truncate">
                                {item.name}
                              </h4>
                              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[12px] text-[#3A2D27]/65 font-light mt-0.5">
                                {item.selectedSize && <span>Size: US {item.selectedSize}</span>}
                                {item.selectedColour && <span>Metal: {item.selectedColour}</span>}
                                <span>
                                  Qty: {item.quantity} &times; {formatPrice(item.price)}
                                </span>
                              </div>
                            </div>
                          </div>

                          <span className="font-semibold text-[15px] text-[#3A2D27] shrink-0">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                  </div>

                  {/* Subtotal & Total */}
                  <div className="pt-4 border-t border-[#E8DFD8] font-inter text-[14px] space-y-2">
                    <div className="flex justify-between items-center text-[#3A2D27]/75">
                      <span className="font-light">Subtotal</span>
                      <span>{formatPrice(order.subtotal)}</span>
                    </div>
                    <div className="flex justify-between items-center text-[#3A2D27]/75">
                      <span className="font-light">Insured FedEx® Shipping</span>
                      <span className="font-semibold text-[#9E7652]">
                        {order.shipping === 0 ? "FREE" : formatPrice(order.shipping)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[17px] text-[#3A2D27] pt-2 font-semibold">
                      <span>Total Paid</span>
                      <span>{formatPrice(order.total)}</span>
                    </div>
                  </div>
                </div>

                {/* Shipping Destination & Delivery Window */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {order.shipping_address && (
                    <div>
                      <h3 className="font-inter font-semibold text-[11px] uppercase tracking-[1.8px] text-[#9E7652] mb-2">
                        Delivery Destination
                      </h3>
                      <p className="font-inter font-light text-[13.5px] text-[#3A2D27]/80 leading-relaxed">
                        {order.shipping_address.address}
                        <br />
                        {order.shipping_address.city}, {order.shipping_address.state}{" "}
                        {order.shipping_address.pincode}
                      </p>
                    </div>
                  )}

                  {!isCancelled && order.status?.toLowerCase() !== "delivered" && (
                    <div className="bg-[#F5EFEB] border border-[#E8DFD8] rounded-[6px] p-4 flex flex-col justify-center">
                      <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-[#9E7652] font-semibold">
                        Estimated US Arrival
                      </span>
                      <p className="font-cormorant text-[22px] text-[#3A2D27] mt-0.5">
                        {order.estimated_delivery_date
                          ? formatOrderDate(order.estimated_delivery_date)
                          : "Within 10–14 Business Days"}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. US Shipping & Returns Support Strip */}
      <section className="w-full bg-[#F5EFEB] border-t border-[#E8DFD8] py-12 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-[#9E7652] shrink-0 mt-0.5" />
            <div>
              <p className="font-cormorant text-[24px] text-[#3A2D27] leading-snug">
                Every parcel is insured from our bench until your signature.
              </p>
              <p className="font-inter font-light text-[13px] text-[#3A2D27]/75 mt-0.5">
                Includes 30-day complimentary US returns and 1st-year ring resizing support.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/shipping-warranty"
              className="px-5 py-3 border border-[#3A2D27] text-[#3A2D27] hover:bg-[#3A2D27] hover:text-[#FDFCFB] font-inter font-medium text-[11px] uppercase tracking-[1.6px] rounded-[2px] transition-colors"
            >
              Shipping &amp; Warranty
            </Link>
            <Link
              href="/contact"
              className="px-5 py-3 bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#4E3D35] font-inter font-medium text-[11px] uppercase tracking-[1.6px] rounded-[2px] transition-colors"
            >
              Contact Concierge
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
