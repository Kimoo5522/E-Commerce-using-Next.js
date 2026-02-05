"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import CartModal from "./CartModal";
import { useCart } from "@/app/store/cart-context";
import { useAuth } from "@/app/store/auth-context";
import Link from "next/link";
import { useRouter } from "next/navigation";

const NavIcons = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { items, totalItems } = useCart();
  const { isAuthenticated, logout, isLoaded } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    setMounted(true);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  // Show loading on server, actual content on client
  if (!mounted) {
    return (
      <div className="flex items-center justify-center gap-5 relative cursor-pointer">
        <div className="flex items-center justify-center gap-1">
          <Image src="/login_icon.svg" alt="" width={33} height={33} />
          <div className="text-gray-600">Login</div>
        </div>
        <div className="flex items-center justify-center gap-1 relative">
          <Image src="/cart_icon.svg" alt="" width={33} height={33} />
        </div>
      </div>
    );
  }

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
        {mounted && totalItems > 0 && (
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
