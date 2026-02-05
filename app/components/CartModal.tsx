"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/app/store/cart-context";

const CartModal = () => {
  const { items, removeItem } = useCart();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    setMounted(true);
  }, []);

  // Show nothing on server, show cart on client
  if (!mounted) {
    return null;
  }

  const total = items.reduce((sum, item) => {
    return sum + parseFloat(item.price) * item.quantity;
  }, 0);

  const handleRemove = (id: string) => {
    removeItem(id);
  };

  const handleCheckout = async () => {
    if (items.length === 0) return;

    setIsLoading(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ items }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        console.error("Failed to create checkout session");
      }
    } catch (error) {
      console.error("Checkout error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-max max-h-[80vh] p-2 absolute top-14 right-0 shadow-[0_3px_10px_rgb(0,0,0,0.2)] bg-white z-20 rounded-md">
      {items.length === 0 ? (
        <div className="p-4 text-gray-500">Cart Is Empty</div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="overflow-y-auto max-h-[50vh] scrollbar-hide">
            {items.map((item, index) => (
              <div
                key={item.id}
                className={`flex gap-6 p-4 items-between ${
                  index !== items.length - 1 ? "border-b border-gray-200" : ""
                }`}
              >
                {item.imageUrl ? (
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    width={90}
                    height={96}
                    className="object-cover rounded-md"
                  />
                ) : (
                  <Image
                    src="/product.webp"
                    alt={item.name}
                    width={90}
                    height={96}
                    className="object-cover rounded-md"
                  />
                )}
                <div className="flex flex-col justify-between flex-1">
                  <span className="font-medium">{item.name}</span>
                  <div className="flex gap-4 items-center">
                    <div className="text-gray-500">${item.price}</div>
                    <div className="text-gray-500">x{item.quantity}</div>
                  </div>
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="cursor-pointer w-18 bg-blue-600 text-white text-sm rounded-md px-3 py-1 hover:bg-blue-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="h-px bg-gray-300" />

          <p className="py-2 text-gray-600 text-center">
            Total:
            <span className="font-semibold text-black ml-2">
              ${total.toFixed(2)}
            </span>
          </p>

          <div className="flex gap-3 justify-center items-center pb-4 px-5">
            <button
              onClick={handleCheckout}
              disabled={isLoading || items.length === 0}
              className="w-35 h-8 cursor-pointer rounded-md bg-white ring-1 hover:bg-blue-500 hover:text-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Loading..." : "Checkout"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartModal;
