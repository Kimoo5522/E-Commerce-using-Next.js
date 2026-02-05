"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "../lib/getProducts";
import { useCart, CartItem } from "@/app/store/cart-context";

interface NewArrivalsClientProps {
  products: Product[];
}

const NewArrivalsClient = ({ products }: NewArrivalsClientProps) => {
  const [showAll, setShowAll] = useState(false);
  const { addItem } = useCart();
  const initialDisplayCount = 8;

  const displayedProducts = showAll
    ? products
    : products.slice(0, initialDisplayCount);

  const hasMoreProducts = products.length > initialDisplayCount;

  const handleAddToCart = (product: Product) => {
    const priceAmount = product.price.toFixed(2);

    const item: CartItem = {
      id: product.id.toString(),
      name: product.title,
      price: priceAmount,
      imageUrl: product.images[0] || null,
      quantity: 1,
    };

    addItem(item);
  };

  return (
    <div className="px-2 sm:px-4 lg:px-8 xl:px-32 mb-36 flex flex-col">
      <div className="relative w-full">
        <h1 className="absolute left-8 top-1/2 -translate-y-1/2 text-4xl font-bold text-white z-10">
          New Arrivals Collection
        </h1>
        <Image
          src="/slider3.jpg"
          alt=""
          width={1600}
          height={400}
          className="object-cover object-right w-full h-75 sm:h-100"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 mt-8 sm:grid-cols-2 lg:grid-cols-4 px-4">
        {displayedProducts.map((product: Product) => {
          const mainImage = product.images[0] || "/product.webp";
          const secondImage = product.images[1] || mainImage;

          return (
            <Link
              href={`/products/${product.id}`}
              key={product.id}
              className="flex flex-col gap-4 group"
            >
              <div className="relative w-full h-80 overflow-hidden rounded-md">
                <Image
                  src={mainImage}
                  alt={product.title || "Product image"}
                  fill
                  sizes="25vw"
                  className="absolute object-cover rounded-md z-10 group-hover:opacity-0 transition-opacity duration-500 ease"
                />
                <Image
                  src={secondImage}
                  alt={`${product.title} hover image` || "Product image 2"}
                  fill
                  sizes="25vw"
                  className="absolute object-cover rounded-md transition-transform duration-500 ease group-hover:scale-110"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex justify-between items-start">
                  <span className="font-medium text-base truncate pr-2">
                    {product.title}
                  </span>
                  <span className="font-semibold text-base text-green-600 whitespace-nowrap">
                    ${product.price.toString()}
                  </span>
                </div>

                {product.description && (
                  <p className="text-sm text-gray-500 line-clamp-2 mt-1">
                    {product.description}
                  </p>
                )}

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleAddToCart(product);
                  }}
                  className="text-sm mt-4 mx-0.5 p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 hover:text-white cursor-pointer transition-colors duration-200"
                >
                  Add to cart
                </button>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Show All / Show Less Button */}
      {hasMoreProducts && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-2 cursor-pointer bg-gray-800 text-white rounded-sm hover:bg-gray-700 transition-colors"
          >
            {showAll
              ? `Show Less (${displayedProducts.length} products)`
              : `Show All Products (${products.length})`}
          </button>
        </div>
      )}

      {/* Back to Top Button */}
      {showAll && products.length > 8 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-blue-500 hover:text-blue-700 text-sm"
          >
            Back to top ↑
          </button>
        </div>
      )}
    </div>
  );
};

export default NewArrivalsClient;
