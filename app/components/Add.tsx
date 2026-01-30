"use client";
import React from "react";
import { useState } from "react";

const Add = () => {
  const [quantity, setQuantity] = useState(1);

  const stock = 4;

  const handleQuantity = (type: "i" | "d") => {
    if (type === "d" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
    if (type === "i" && quantity < stock) {
      setQuantity((prev) => prev + 1);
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
        <button className="bg-blue-500 text-white rounded-2xl px-6 py-2 cursor-pointer hover:bg-blue-600 transition-colors">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Add;
