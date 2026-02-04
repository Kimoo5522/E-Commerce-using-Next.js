"use client";
import Image from "next/image";
import Link from "next/link";
import { useCartStore, CartItem } from "@/app/store/cart-store";
import { Product } from "@/app/lib/getProducts";
import { useRef, useState } from "react";

interface Props {
  products: Product[];
}

const NewArrivals = ({ products }: Props) => {
  const { addItem } = useCartStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showArrows] = useState(products.length > 4);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 600;
      scrollRef.current.scrollBy({
        left: direction === "right" ? scrollAmount : -scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    e.stopPropagation();

    const priceAmount = product.price.toFixed(2);

    const item: CartItem = {
      id: product.id.toString(),
      name: product.title || "Unknown Product",
      price: priceAmount,
      imageUrl: product.images[0] || null,
      quantity: 1,
    };

    addItem(item);
  };

  return (
    <div className="relative mt-12">
      {/* Navigation Arrows */}
      {showArrows && (
        <div className="hidden md:absolute -top-12 right-0 md:flex gap-2">
          <button
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors cursor-pointer"
          >
            <Image
              src="/chevron_left.svg"
              alt="Scroll left"
              width={24}
              height={24}
            />
          </button>
          <button
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors cursor-pointer"
          >
            <Image
              src="/chevron_right.svg"
              alt="Scroll right"
              width={24}
              height={24}
            />
          </button>
        </div>
      )}

      <div
        ref={scrollRef}
        className="flex gap-x-8 overflow-x-auto scrollbar-hide pb-4 mb-24"
      >
        {products.map((product) => {
          const mainImage = product.images[0] || "/product.webp";
          const secondImage = product.images[1] || mainImage;

          return (
            <div
              key={product.id}
              className="flex flex-col gap-4 min-w-70 sm:min-w-[45%] lg:min-w-[22%]"
            >
              <Link
                href={`/products/${product.id}`}
                className="flex flex-col gap-4"
              >
                <div className="relative w-full h-80">
                  <Image
                    src={mainImage}
                    alt={product.title || "Product image"}
                    fill
                    sizes="25vw"
                    className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
                  />
                  <Image
                    src={secondImage}
                    alt={`${product.title} hover image` || "Product image 2"}
                    fill
                    sizes="25vw"
                    className="absolute object-cover rounded-md"
                  />
                </div>
                <div className="flex flex-col">
                  <div className="flex justify-between">
                    <span className="font-medium">{product.title}</span>
                    <span className="font-semibold text-sm">
                      ${product.price.toString()}
                    </span>
                  </div>
                  {product.description && (
                    <p className="text-sm text-gray-500 line-clamp-2">
                      {product.description}
                    </p>
                  )}
                </div>
              </Link>
              <button
                onClick={(e) => handleAddToCart(e, product)}
                aria-label={`Add ${product.title} to cart`}
                className="text-sm mt-4 mx-0.5 p-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 hover:text-white cursor-pointer"
              >
                Add to cart
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NewArrivals;
