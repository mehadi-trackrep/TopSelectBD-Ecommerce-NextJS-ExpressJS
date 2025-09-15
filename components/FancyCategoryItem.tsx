// *********************
// Role of the component: Fancy Category Item with orange theme
// Name of the component: FancyCategoryItem.tsx
// Developer: Your Name
// Version: 1.0
// Component call: <FancyCategoryItem title={title} href={href} ><Image /></FancyCategoryItem>
// Input parameters: FancyCategoryItemProps interface
// Output: Fancy category item with orange theme, shadows, and animations
// *********************

import Link from "next/link";
import React, { type ReactNode } from "react";

interface FancyCategoryItemProps {
  children: ReactNode;
  title: string;
  href: string;
}

const FancyCategoryItem = ({ title, children, href }: FancyCategoryItemProps) => {
  return (
    <Link href={href} className="block">
      <div className="flex flex-col items-center gap-y-3 cursor-pointer bg-white py-6 rounded-xl text-center shadow-fancy-orange-lg transition-all duration-300 hover:shadow-fancy-orange-xl hover:-translate-y-1 fade-in">
        <div className="p-3 bg-fancy-orange-100 rounded-full text-fancy-orange-600">
          {children}
        </div>
        <h3 className="font-bold text-lg text-fancy-orange-700">{title}</h3>
        <span className="text-fancy-orange-500 text-sm font-medium">Shop Now →</span>
      </div>
    </Link>
  );
};

export default FancyCategoryItem;