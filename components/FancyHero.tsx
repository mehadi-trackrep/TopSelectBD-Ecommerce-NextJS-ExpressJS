// *********************
// Role of the component: Fancy Hero Section with orange theme
// Name of the component: FancyHero.tsx
// Developer: Your Name
// Version: 1.0
// Component call: <FancyHero />
// Input parameters: no input parameters
// Output: Fancy hero section with orange theme, shadows, and animations
// *********************

import React from "react";
import FancyOrangeButton from "./FancyOrangeButton";
import Link from "next/link";

const FancyHero = () => {
  return (
    <div className="relative bg-gradient-to-r from-fancy-orange-50 to-fancy-orange-100 py-16 px-8 rounded-2xl shadow-fancy-orange-xl mb-16 fade-in">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <h1 className="text-4xl md:text-5xl font-bold text-fancy-orange-900 mb-4">
            Discover Amazing Products
          </h1>
          <p className="text-lg text-fancy-orange-700 mb-8">
            Shop the latest trends with exclusive discounts and fast delivery. 
            Elevate your shopping experience with our premium selection.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <FancyOrangeButton>
              <Link href="/shop">Shop Now</Link>
            </FancyOrangeButton>
            <FancyOrangeButton className="bg-white text-fancy-orange-600 hover:bg-fancy-orange-50">
              <Link href="/products">View Collection</Link>
            </FancyOrangeButton>
          </div>
        </div>
        <div className="order-1 md:order-2 relative">
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-fancy-orange-lg">
            <div className="absolute inset-0 bg-gradient-to-tr from-fancy-orange-400 to-fancy-orange-600 opacity-80"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-white text-center p-8">
                <h2 className="text-3xl font-bold mb-2">Summer Sale</h2>
                <p className="text-5xl font-bold mb-4">UP TO 50% OFF</p>
                <p className="text-xl">On selected items</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-fancy-orange-200 rounded-full opacity-50"></div>
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-fancy-orange-300 rounded-full opacity-50"></div>
        </div>
      </div>
    </div>
  );
};

export default FancyHero;