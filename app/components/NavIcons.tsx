"use client";
import Image from "next/image";
import { useState } from "react";
import CartModal from "./CartModal";
import { useCartStore } from "@/app/store/cart-store";
import { useAuth } from "@/app/store/auth-context";
import Link from "next/link";
import { useRouter } from "next/navigation";

const NavIcons = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { items } = useCartStore();
  const { isAuthenticated, logout } = useAuth();
  const router = useRouter();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="flex items-center justify-center gap-5 relative cursor-pointer">
      {isAuthenticated ? (
        <div
          className="flex items-center justify-center gap-1"
          onClick={handleLogout}
        >
          <Image src="/logout.svg" alt="" width={33} height={33} />
          <div className="text-gray-600">Logout</div>
        </div>
      ) : (
        <Link href="/login">
          <div className="flex items-center justify-center gap-1">
            <Image src="/login_icon.svg" alt="" width={33} height={33} />
            <div className="text-gray-600">Login</div>
          </div>
        </Link>
      )}

      {/* Cart Icon */}
      <div
        className="flex items-center justify-center gap-1 relative"
        onClick={() => {
          setIsCartOpen((prev) => !prev);
        }}
      >
        <Image src="/cart_icon.svg" alt="" width={33} height={33} />
        {totalItems > 0 && (
          <div className="h-7 w-7 rounded-full bg-blue-500 text-white flex justify-center items-center absolute -top-3 -right-4">
            {totalItems}
          </div>
        )}
      </div>
      {isCartOpen && <CartModal />}
    </div>
  );
};

export default NavIcons;
