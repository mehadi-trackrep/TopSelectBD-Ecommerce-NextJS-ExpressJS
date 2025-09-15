// *********************
// Role of the component: Featured product item with fancy orange theme
// Name of the component: FancyProductItem.tsx
// Developer: Your Name
// Version: 1.0
// Component call: <FancyProductItem product={product} />
// Input parameters: { product: Product }
// Output: Fancy product item with orange theme, shadows, and animations
// *********************

import Image from "next/image";
import React from "react";
import Link from "next/link";
import ProductItemRating from "@/components/ProductItemRating";
import { sanitize } from "@/lib/sanitize";

const FancyProductItem = ({ product }: { product: Product }) => {
  return (
    <div className="flex flex-col items-center gap-y-2 bg-white rounded-xl overflow-hidden shadow-fancy-orange-lg transition-all duration-300 hover:shadow-fancy-orange-xl hover:-translate-y-1 fade-in-up">
      <div className="relative w-full h-48 overflow-hidden">
        <Link href={`/product/${product.slug}`}>
          <Image
            src={
              product.mainImage
                ? `/${product.mainImage}`
                : "/product_placeholder.jpg"
            }
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-500 hover:scale-110"
            alt={sanitize(product?.title) || "Product image"}
          />
        </Link>
      </div>
      <div className="p-4 w-full">
        <Link
          href={`/product/${product.slug}`}
          className="text-lg font-semibold text-fancy-orange-700 hover:text-fancy-orange-500 transition-colors duration-300 block mb-1"
        >
          {sanitize(product.title)}
        </Link>
        <p className="text-xl font-bold text-fancy-orange-600 mb-2">
          ${product.price}
        </p>

        <ProductItemRating productRating={product?.rating} />
        <div className="mt-3 flex gap-2">
          <Link
            href={`/product/${product?.slug}`}
            className="flex-1 text-center py-2 px-4 bg-gradient-to-r from-fancy-orange-500 to-fancy-orange-600 text-white font-medium rounded-lg shadow-fancy-orange hover:shadow-fancy-orange-lg transition-all duration-300 hover:-translate-y-0.5"
          >
            View
          </Link>
          <button className="flex-1 py-2 px-4 bg-white border-2 border-fancy-orange-500 text-fancy-orange-500 font-medium rounded-lg shadow-fancy-orange hover:shadow-fancy-orange-lg transition-all duration-300 hover:-translate-y-0.5">
            Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default FancyProductItem;