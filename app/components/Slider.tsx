"use client";
// import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const slides = [
  {
    id: "1",
    src: "/slider1.jpg",
    description: "Sale up to 50% off",
    title: "Summer Sale Collections",
    href: "/",
  },
  {
    id: "2",
    src: "/slider2.jpg",
    description: "Sale up to 50% off",
    title: "Winter Sale Collections",
    href: "/",
  },
  {
    id: "3",
    src: "/slider3.jpg",
    description: "Sale up to 50% off",
    title: "Spring Sale Collections",
    href: "/",
  },
];

const Slider = () => {
  const [current, setCurrent] = useState(0);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  //   }, 3000);

  //   return () => clearInterval(interval);
  // }, []);

  return (
    <div className="relative w-full h-[calc(100vh-80px)] overflow-hidden">
      {/* Slider Container with Translation */}
      <div
        className="flex h-full transition-transform duration-1000 ease-in-out"
        style={{
          transform: `translateX(-${current * 100}%)`,
        }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="w-full h-full shrink-0 relative">
            {/* Image Section */}
            <div className="w-full h-full">
              <Image
                src={slide.src}
                alt=""
                fill
                className="object-cover object-right"
              />
            </div>

            {/* Description Section */}
            <div className="absolute inset-0 flex flex-col gap-8 items-center justify-center">
              <div className="text-xl">{slide.description}</div>
              <div className="text-4xl font-bold">{slide.title}</div>
              <Link href={slide.href}>
                <button className="w-30 h-10 cursor-pointer bg-black hover:bg-white hover:text-black hover:ring-1 text-white rounded-md">
                  Shop Now
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Dot Navigation */}
      <div className="absolute m-auto flex gap-4 left-1/2 bottom-8 transform -translate-x-1/2">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`w-3 h-3 rounded-full ring-1 ring-gray-600 flex justify-center items-center cursor-pointer transition-transform duration-300 ${
              current === index ? "scale-150" : ""
            }`}
            onClick={() => setCurrent(index)}
          >
            {current === index && (
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Slider;
