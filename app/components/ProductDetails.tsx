"use client";

import React, { useState } from "react";
import Image from "next/image";
import Stripe from "stripe";
import { useCartStore, CartItem } from "@/app/store/cart-store";

interface Props {
  product: Stripe.Product;
}

const ProductDetails = ({ product }: Props) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const { items, addItem } = useCartStore();
  const cartItem = items.find((item) => item.id === product.id);

  const stock = 4;
  const handleQuantity = (type: "i" | "d") => {
    if (type === "d" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
    if (type === "i" && quantity < stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const handleAddToCart = () => {
    const price = product.default_price as Stripe.Price;
    const priceAmount =
      typeof price.unit_amount === "number"
        ? (price.unit_amount / 100).toFixed(2)
        : "0.00";

    const item: CartItem = {
      id: product.id,
      name: product.name,
      price: priceAmount,
      imageUrl: product.images[0] || null,
      quantity: quantity,
    };

    addItem(item);
    alert("Item added to cart!");
  };

  return (
    <div className="flex flex-col sm:flex-row sm:gap-8 sm:px-32 mb-24">
      {/* Image Section */}
      <div className="flex flex-col gap-2">
        <div className="w-full mb-4">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={400}
            height={400}
            className=""
          />
        </div>

        <div className="flex gap-1 sm:gap-8 cursor-pointer mb-4">
          <Image
            src={product.images[0]}
            alt=""
            width={77}
            height={40}
            className=""
          />
          <Image
            src={product.images[0]}
            alt=""
            width={77}
            height={40}
            className=""
          />
          <Image
            src={product.images[0]}
            alt=""
            width={77}
            height={40}
            className=""
          />
          <Image
            src={product.images[0]}
            alt=""
            width={77}
            height={40}
            className=""
          />
        </div>
      </div>

      {/* Text Section */}
      <div className="p-4 w-1/2">
        <h1 className="text-xl font-semibold mb-2">{product.name}</h1>
        <p className="font-semibold mb-2">
          $
          {typeof product.default_price !== "string" &&
          product.default_price?.unit_amount
            ? (product.default_price.unit_amount / 100).toFixed(2)
            : "0.00"}
        </p>
        <div className="flex gap-2 justify-between flex-wrap">
          <div>
            <p className="mr-4">Size:</p>
          </div>
          <div className="flex gap-2">
            {["XS", "S", "M", "L", "XL"].map((size) => (
              <p
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`w-8 h-6 text-center cursor-pointer rounded-md ring-1 ${
                  selectedSize === size
                    ? "ring-blue-500 bg-blue-100"
                    : "ring-black"
                }`}
              >
                {size}
              </p>
            ))}
          </div>

          <div className="h-px bg-gray-300 w-full my-4" />

          {/* Quantity and Add to Cart */}
          <div className="w-full mt-2">
            <h3 className="font-semibold my-2">Choose a Quantity</h3>

            <div className="flex justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="flex justify-between items-center bg-gray-300 w-28 rounded-3xl px-4 py-1">
                  <button
                    className="cursor-pointer text-2xl hover:text-blue-500"
                    onClick={() => handleQuantity("d")}
                  >
                    -
                  </button>
                  <span className="font-semibold">{quantity}</span>
                  <button
                    className="cursor-pointer text-2xl hover:text-blue-500"
                    onClick={() => handleQuantity("i")}
                  >
                    +
                  </button>
                </div>

                <div className="font-sm">
                  only{" "}
                  <span className="text-orange-400 font-semibold">
                    {stock} items 
                  </span>{" "}
                  left!
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="bg-blue-500 text-white rounded-2xl px-6 py-2 cursor-pointer hover:bg-blue-600 transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>

          <div className="h-px bg-gray-300 w-full my-4" />

          <div>
            <div className="my-4 mt-8">
              <h1 className="font-semibold">Product Info</h1>
              <p>
                Short dress with a plunging V-neckline and tie detail. Wide
                sleeves falling below the elbow. Contrast bead details.
                Invisible back zip fastening.
              </p>
            </div>

            <div className="h-px bg-gray-300" />

            <div className="my-4">
              <h1 className="font-semibold">Return & Refund Policy</h1>
              <p>
                Short dress with a plunging V-neckline and tie detail. Wide
                sleeves falling below the elbow. Contrast bead details.
                Invisible back zip fastening.
              </p>
            </div>

            <div className="h-px bg-gray-300" />

            <div className="my-4">
              <h1 className="font-semibold">Product Details</h1>
              <p>
                Short dress with a plunging V-neckline and tie detail. Wide
                sleeves falling below the elbow. Contrast bead details.
                Invisible back zip fastening.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
