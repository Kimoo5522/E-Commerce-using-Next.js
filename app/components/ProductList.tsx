import Image from "next/image";
import Link from "next/link";
import Stripe from "stripe";

interface props {
  products: Stripe.Product
}

const ProductList = ({products}: props) => {
  

  return (
    <div className="mt-12 flex gap-x-8 gap-y-16 justify-between flex-wrap">
      <Link
        href="/"
        key=""
        className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]"
      >
        <div className="relative w-full h-80">
          <Image
            src="/"
            alt=""
            fill
            sizes="25vw"
            className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
          />
          {hh && (
            <Image
              src="/"
              alt=""
              fill
              sizes="25vw"
              className="absolute object-cover rounded-md"
            />
          )}
        </div>
        <div className="flex justify-between">
          <span className="font-medium"></span>
          <span className="font-semibold">$</span>
        </div>
      </Link>
    </div>
  );
};

export default ProductList;
