"use client";
import React, { useState } from "react";
import { useCart, CartItem } from "@/app/store/cart-context";
import { Product } from "@/app/lib/getProducts";

interface AddProps {
  product: Product;
  onAddToCart?: () => void;
}

const Add = ({ product, onAddToCart }: AddProps) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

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
    const priceAmount = product.price.toFixed(2);

    const item: CartItem = {
      id: product.id.toString(),
      name: product.title,
      price: priceAmount,
      imageUrl: product.images[0] || null,
      quantity: quantity,
    };

    addItem(item);

    // Show success feedback
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);

    // Trigger callback if provided
    if (onAddToCart) {
      onAddToCart();
    }
  };

  return (
    <div className="w-full mt-2">
      <h3 className="font-semibold my-2">Choose a Quantity</h3>

      <div className="flex justify-between items-center gap-4 ">
        {/* Left side - Quantity and Stock info */}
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
            <span className="text-orange-400 font-semibold">{stock} items</span>{" "}
            left!
          </div>
        </div>

        {/* Right side - Add to Cart button */}
        <button
          onClick={handleAddToCart}
          className={`${
            added ? "bg-green-500" : "bg-blue-500"
          } text-white rounded-2xl px-6 py-2 cursor-pointer hover:bg-blue-600 transition-colors`}
        >
          {added ? "✓ Added" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default Add;
