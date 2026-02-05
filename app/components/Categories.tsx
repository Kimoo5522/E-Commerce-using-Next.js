import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ProductCategory } from "@/app/lib/getCategories";

interface Props {
  categories: ProductCategory[];
}

const Categories = ({ categories }: Props) => {
  // Get category names to display (use "Category X" if name is missing)
  const displayCategories = categories.map((cat) => ({
    ...cat,
    name: cat.name || "Unnamed Category",
    image: cat.image || "/product.webp",
  }));

  return (
    <div className="flex gap-4 md:gap-8 overflow-x-scroll scrollbar-hide pb-4">
      {displayCategories.map((category) => (
        <Link
          href={`/products?category=${category.id}`}
          key={category.id}
          className="shrink-0 w-40 sm:w-48 md:w-56 lg:w-64"
        >
          <div className="relative bg-gray-100 h-48 md:h-56 lg:h-64 rounded-lg overflow-hidden group">
            <Image
              src={category.image}
              alt={category.name || "Category image"}
              fill
              sizes="22vw"
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />

            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <h2 className="text-lg md:text-xl font-semibold capitalize truncate">
                {category.name}
              </h2>
              <p className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Shop now →
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Categories;
