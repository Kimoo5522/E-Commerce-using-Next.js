"use client";

import Image from "next/image";
import { useState } from "react";
import CartModal from "./CartModal";
import ProfileModal from "./ProfileModal";

const NavIcons = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <div className="flex items-center justify-center gap-5 relative cursor-pointer">
      {/* Login Icon */}
      <div
        className="flex items-center justify-center gap-1"
        onClick={() => {
          setIsProfileOpen((prev) => !prev);
          if (isCartOpen) {
            setIsCartOpen(false);
          }
        }}
      >
        <Image src="/login_icon.svg" alt="" width={33} height={33} />
        <div className="text-gray-600">Login</div>
      </div>
      {isProfileOpen && <ProfileModal />}

      {/* Cart Icon */}
      <div
        className="flex items-center justify-center gap-1 relative"
        onClick={() => {
          setIsCartOpen((prev) => !prev);
          if (isProfileOpen) {
            setIsProfileOpen(false);
          }
        }}
      >
        <Image src="/cart_icon.svg" alt="" width={33} height={33} />
        <div className="h-7 w-7 rounded-full bg-blue-500 text-white flex justify-center items-center absolute -top-3 -right-4">
          3
        </div>
      </div>
      {isCartOpen && <CartModal />}
    </div>
  );
};

export default NavIcons;
