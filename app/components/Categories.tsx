import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/app/lib/getProducts";

interface Props {
  products: Product[];
}

const Categories = ({ products }: Props) => {
  return (
    <div className="flex gap-4 md:gap-8 overflow-x-scroll scrollbar-hide">
      {products.map((product) => {
        const mainImage = product.images[0] || "/product.webp";
        return (
          <Link
            href={`/products/${product.id}`}
            key={product.id}
            className="shrink-0 w-full sm:w-1/2 lg:w-1/4 xl:w-1/6"
          >
            <div className="relative bg-red-500 h-90">
              <Image
                src={mainImage}
                alt={product.title || "Category image"}
                fill
                sizes="22vw"
                className="object-cover"
              />
            </div>
            <h1 className="mt-6 px-4 md:px-8 xl:px-14 tracking-wide">
              {product.title || "Category"}
            </h1>
          </Link>
        );
      })}
    </div>
  );
};

export default Categories;
