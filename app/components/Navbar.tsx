"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/app/store/cart-context";
import { useEffect, useState } from "react";
// import SearchBar from "./SearchBar";
import NavIcons from "./NavIcons";

const Navbar = () => {
  const { totalItems } = useCart();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    setMounted(true);
  }, []);

 
  return (
    <div className="md:px-8 xl:px-14 bg-white sticky top-0 z-1000">
      {/* Mobile */}
      <div className="h-20 pl-4 flex justify-between items-center md:hidden relative">
        <Image
          src={menuOpen ? "/close.svg" : "/menu111.png"}
          alt={menuOpen ? "Close menu" : "Open menu"}
          width={22}
          height={22}
          className="w-8 h-8 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        />

        {menuOpen && (
          <div className="absolute top-20 left-0 h-screen w-full bg-black text-white text-xl flex flex-col items-center justify-center py-4 z-10">
            <Link href="/" className="py-4" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link
              href="/NewArrivals"
              className="py-4"
              onClick={() => setMenuOpen(false)}
            >
              New Arrivals
            </Link>
            <Link
              href="/products"
              className="py-4"
              onClick={() => setMenuOpen(false)}
            >
              Products
            </Link>
          </div>
        )}

        <div className="cursor-pointer">
          <Link href="/" className="flex gap-2">
            <Image
              src="/logo.svg"
              alt="site-logo"
              width={32}
              height={32}
              className=""
            />
            <div className="text-2xl tracking-wide">LAMA</div>
          </Link>
        </div>

        <div
          className="cursor-pointer flex items-center justify-center gap-1 pr-4"
          suppressHydrationWarning
        >
          <Image src="/cart_icon.svg" alt="" width={33} height={33} />
          {mounted && totalItems > 0 ? (
            <div className="h-7 w-7 rounded-full bg-blue-500 text-white flex justify-center items-center">
              {totalItems}
            </div>
          ) : null}
        </div>
      </div>

      {/* Bigger Screens */}
      <div className="hidden md:flex items-center justify-center h-20 gap-4">
        {/* Left */}
        <div className="w-1/2 cursor-pointer flex justify-between gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.svg" alt="logo" width={40} height={40} />
            <div className="text-2xl tracking-wide">LAMA</div>
          </Link>
          {/* <SearchBar /> */}
        </div>

        {/* Right */}
        <div className="w-1/2 flex justify-between items-center">
          <div className="flex gap-14 text-gray-600 text-lg">
            <Link href="/">Home</Link>
            <Link href="/NewArrivals">New Arrivals</Link>
            <Link href="/products">Products</Link>
          </div>
          <NavIcons />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
