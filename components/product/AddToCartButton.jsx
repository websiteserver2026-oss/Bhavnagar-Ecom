"use client";

import { useState } from "react";
import { Heart, ChevronDown } from "lucide-react";
import { useCart } from "@/lib/CartContext";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState(product?.size_options?.[0] || null);
  const [selectedColour, setSelectedColour] = useState(product?.colour_options?.[0] || null);
  const [isSizeOpen, setIsSizeOpen] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [cartStatus, setCartStatus] = useState("ADD TO BAG");

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColour);
    setCartStatus("ADDED TO BAG ✓");
    setTimeout(() => {
      setCartStatus("ADD TO BAG");
    }, 2000);
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  return (
    <>
      {/* Size Selector (show if options exist) */}
      {product.size_options && product.size_options.length > 0 && (
        <div className="mb-6">
          <button
            onClick={() => setIsSizeOpen(!isSizeOpen)}
            className="flex items-center gap-1.5 text-[11px] font-inter uppercase tracking-[1.5px] text-[#3A2D27] hover:text-[#CFA886] transition-colors py-1.5 focus:outline-none mb-3"
          >
            <span>SELECT SIZE: {selectedSize || "CHOOSE A SIZE"}</span>
            <ChevronDown 
              className={`w-3.5 h-3.5 text-[#CFA886] transition-transform duration-200 ${isSizeOpen ? 'rotate-180' : ''}`} 
            />
          </button>
          
          {isSizeOpen && (
            <div className="flex flex-col gap-2 mt-1">
              {product.size_options.map((sz) => (
                <button
                  key={sz}
                  onClick={() => {
                    setSelectedSize(sz);
                    setIsSizeOpen(false);
                  }}
                  className={`text-left text-[12px] font-inter transition-colors focus:outline-none ${
                    selectedSize === sz
                      ? "text-[#CFA886] font-medium"
                      : "text-[#3A2D27] hover:text-[#CFA886]"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Colour Selector (show if options exist) */}
      {product.colour_options && product.colour_options.length > 0 && (
        <div className="mb-8">
          <span className="font-inter font-medium text-[12px] tracking-[1.5px] uppercase text-[#3A2D27] mb-3 block">
            Select Colour
          </span>
          <div className="flex flex-wrap gap-2">
            {product.colour_options.map((col) => (
              <button
                key={col}
                onClick={() => setSelectedColour(col)}
                className={`px-4 py-2.5 rounded-full font-inter font-medium text-[13px] border transition-all duration-300 ${
                  selectedColour === col
                    ? "bg-[#3A2D27] border-[#3A2D27] text-white"
                    : "bg-white border-[#3A2D27] text-[#3A2D27] hover:border-[#CFA886] hover:text-[#CFA886]"
                }`}
              >
                {col}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Buttons stack */}
      <div className="space-y-3">
        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={cartStatus.startsWith("ADDED")}
          className="w-full h-[52px] bg-[#3A2D27] text-[#FFFFFF] font-inter font-medium text-[13px] tracking-[2px] uppercase transition-all duration-300 hover:opacity-90 active:scale-[0.99] flex items-center justify-center disabled:opacity-100"
        >
          {cartStatus}
        </button>

        {/* Add to Wishlist Button */}
        <button
          onClick={toggleWishlist}
          className={`w-full h-[52px] border font-inter font-medium text-[13px] tracking-[2px] uppercase transition-all duration-300 active:scale-[0.99] flex items-center justify-center gap-2 ${
            isWishlisted
              ? "bg-[#CFA886] border-[#CFA886] text-[#3A2D27] hover:bg-[#CFA886]/90"
              : "bg-white border-[#3A2D27] text-[#3A2D27] hover:bg-[#F5EFEB]/30"
          }`}
        >
          <Heart
            className={`w-[16px] h-[16px] transition-colors duration-300 ${
              isWishlisted ? "fill-[#3A2D27] stroke-[#3A2D27]" : "stroke-[#3A2D27] fill-none"
            }`}
          />
          {isWishlisted ? "WISHLISTED" : "ADD TO WISHLIST"}
        </button>
      </div>
    </>
  );
}
