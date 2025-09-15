// *********************
// Role of the component: Category Item that will display category icon, category name and link to the category
// Name of the component: CategoryItem.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <CategoryItem title={title} href={href} ><Image /></CategoryItem>
// Input parameters: CategoryItemProps interface
// Output: Category icon, category name and link to the category
// *********************

import Link from "next/link";
import React, { type ReactNode } from "react";

interface CategoryItemProps {
  children: ReactNode;
  title: string;
  href: string;
}

const CategoryItem = ({ title, children, href }: CategoryItemProps) => {
  return (
    <Link href={href}>
      <div className="flex flex-col items-center gap-y-2 cursor-pointer bg-white py-5 text-black hover:bg-gradient-to-r hover:from-fancy-orange-50 hover:to-fancy-orange-100 shadow-fancy-orange rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-fancy-orange-lg fade-in">
        {children}

        <h3 className="font-semibold text-xl text-fancy-orange-700">{title}</h3>
      </div>
    </Link>
  );
};

export default CategoryItem;
