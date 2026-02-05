import React from "react";
import Image from "next/image";

const Footer = () => {
  return (
    <div className="relative mt-8">
      <div className="hidden absolute -top-18 left-80 bg-blue-500 rounded-md p-4 w-1/2 xl:flex flex-col gap-4 justify-center items-center ">
        <h1 className="text-white font-bold text-2xl">
          LAMA <span className="text-gray-300 text-2xl font-bold">Store</span>
        </h1>
        <p className="text-gray-300">
          Register your email not to miss the last minutes off+ Free delivery
        </p>
        <input
          type="text"
          placeholder="Enter your email"
          className="h-8 w-1/3 bg-white rounded-md pl-4 outline-0"
        />
      </div>

      <div className="grid grid-cols-2 max-sm:py-2 px-12 xl:flex xl:flex-row xl:gap-16 xl:pb-16 xl:pt-30 justify-center bg-blue-200">
        <div className="flex flex-col items-center gap-4">
          <div className="font-semibold text-medium">Company</div>
          <div className="flex flex-col gap-1">
            <span className="text-gray-600">About Us</span>
            <span className="text-gray-600">Our Store</span>
            <span className="text-gray-600">Contact Us</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 ">
          <div className="font-semibold text-medium">How to Buy</div>
          <div className="flex flex-col gap-1">
            <span className="text-gray-600">Making Payments</span>
            <span className="text-gray-600">Delivery Options</span>
            <span className="text-gray-600">Buyer Protection </span>
            <span className="text-gray-600">New User Guide </span>
          </div>
        </div>

        <div className="flex flex-col  items-center gap-4 ">
          <div className="font-semibold text-medium">Career Opportunities</div>
          <div className="flex flex-col gap-1">
            <span className="text-gray-600">Selling Programs</span>
            <span className="text-gray-600">Advertise</span>
            <span className="text-gray-600">Cooperation </span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 ">
          <div className="font-semibold text-medium">Help</div>
          <div className="flex flex-col gap-1">
            <span className="text-gray-600">Contacts Uss</span>
            <span className="text-gray-600">FAQ</span>
            <span className="text-gray-600">Privacy Policy </span>
          </div>
        </div>
      </div>
      {/* Bottom Side */}
      <div className="bg-white w-full h-20 px-0.5 flex flex-col gap-2 items-center xl:flex-row xl:gap-4 xl:justify-around py-8">
        <div className="text-gray-500">
          165-179 Forster Road City of Monash, Melbourne, Australia
        </div>

        <div className="text-gray-500">
          ©2023 Copyright in reserved for L shop
        </div>

        <div className="xl:flex gap-4 ">
          <Image src="/mastercard.jpg" alt="" width={22} height={22} />
          <Image src="/payball.webp" alt="" width={22} height={22} />
        </div>
      </div>
    </div>
  );
};

export default Footer;
