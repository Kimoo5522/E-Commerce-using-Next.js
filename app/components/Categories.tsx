import React from "react";
import Image from "next/image";
import Link from "next/link";
import { wixClientServer } from "../lib/wixClientServer";

const Categories = async () => {
  const wixClient = await wixClientServer();
  const categories = await wixClient.collections.queryCollections().find();


  return (
    <div className="px-2 overflow-x-scroll scrollbar-hide">
      <div className="flex gap-4 md:gap-8">
        {categories.items.map((items) => (
          <Link
            href={`/list?cat=${items.slug}`}
            className="shrink-0 w-full sm:w-1/2 lg:w-1/4 xl:w-1/6 "
            key={items._id}
          >
            <div className="relative bg-red-500  h-90">
              <Image
                src={items.media?.mainMedia?.image?.url || "/product.webp"}
                alt=""
                fill
                sizes="22vw"
              />
            </div>
            <h1 className="mt-6 px-4 md:px-8 xl:px-14 tracking-wide">
              {items.name}
            </h1>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
