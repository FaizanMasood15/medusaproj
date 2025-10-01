"use client";

import { useState } from "react";

export default function PromotionalBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null; // Don't render anything if the banner is not visible
  }

  return (
    <div className="relative flex items-center justify-center h-8 px-4 text-sm text-white bg-gray-800">
      <p className="font-semibold text-center uppercase">
        EXTRA 20% OFF ALL SALE WITH: SALE20
      </p>
      <button 
        onClick={() => setIsVisible(false)} 
        className="absolute right-4 text-xl"
      >
        &times;
      </button>
    </div>
  );
}