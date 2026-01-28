"use client";

import React from "react";
import Image from "next/image";

const CartModal = () => {
  const cartItems = true;

  return (
    <div className="w-max p-2 absolute top-14 right-0 shadow-[0_3px_10px_rgb(0,0,0,0.2)] bg-white z-20">
      {!cartItems ? (
        <div>Cart Is Empty</div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex gap-6 p-4 items-between border-b border-gray-200">
            <Image src="/product.webp" alt="" width={90} height={96} />
            <div className="flex flex-col justify-between">
              <span>Description</span>
              <div className="flex gap-16">
                <div className="text-gray-500">$1200</div>
                <button className="cursor-pointer w-18 bg-blue-600 text-white text-sm rounded-md ">Remove</button>
              </div>
            </div>
          </div>

          <p className="pl-5 py-2 text-gray-600">
            Total: <span className="font-semibold text-black ml-2">$55</span>
          </p>

          <div className="flex gap-3 justify-center items-center pb-4 px-5">
            <button className="w-35 h-8 cursor-pointer rounded-md bg-blue-600 text-white flex justify-center items-center">
              view Bag
            </button>
            <button className="w-35 h-8 cursor-pointer rounded-md bg-white ring-1">
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartModal;
