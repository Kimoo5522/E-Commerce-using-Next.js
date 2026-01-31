"use client";

import Image from "next/image";
import Link from "next/link";
import { Stripe } from "stripe";
import { useCartStore, CartItem } from "@/app/store/cart-store";

interface Props {
  products: Stripe.Product[];
}

const NewArrivals = ({ products }: Props) => {
  const { addItem } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent, product: Stripe.Product) => {
    e.preventDefault();
    e.stopPropagation();

    const price = product.default_price as Stripe.Price | null;
    const priceAmount =
      price && price.unit_amount
        ? (price.unit_amount / 100).toFixed(2)
        : "0.00";

    const item: CartItem = {
      id: product.id,
      name: product.name || "Unknown Product",
      price: priceAmount,
      imageUrl: product.images[0] || null,
      quantity: 1,
    };

    addItem(item);
  };

  return (
    <div className="mt-12 flex gap-x-8 overflow-x-auto scrollbar-hide pb-4 mb-24">
      {products.map((product) => {
        const price = product.default_price as Stripe.Price | null;
        const mainImage = product.images[0] || "/product.webp";
        const secondImage = product.images[1] || mainImage;

        return (
          <Link
            href={`/products/${product.id}`}
            key={product.id}
            className="flex flex-col gap-4 min-w-70 sm:min-w-[45%] lg:min-w-[22%]"
          >
            <div className="relative w-full h-80">
              <Image
                src={mainImage}
                alt={product.name || "Product image"}
                fill
                sizes="25vw"
                className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
              />
              <Image
                src={secondImage}
                alt={`${product.name} hover image` || "Product image 2"}
                fill
                sizes="25vw"
                className="absolute object-cover rounded-md"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex justify-between">
                <span className="font-medium">{product.name}</span>
                <span className="font-semibold text-sm">
                  $
                  {price && price.unit_amount
                    ? price.unit_amount / 100
                    : "0.00"} 
                </span>
              </div>
              {product.description && (
                <p className="text-sm text-gray-500 line-clamp-2">
                  {product.description}
                </p>
              )}
              <button
                onClick={(e) => handleAddToCart(e, product)}
                className="text-sm mt-4 mx-0.5 p-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 hover:text-white cursor-pointer"
              >
                Add to cart
              </button>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default NewArrivals;
