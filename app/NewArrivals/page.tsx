import { stripe } from "../lib/stripe";
import Link from "next/link";
import Image from "next/image";
import Stripe from "stripe";

const page = async ({ params }: { params: { id: string } }) => {
  const products = await stripe.products.list({
    expand: ["data.default_price"],
    limit: 20,
  });

  return (
    <div className="px-2 sm:px-4 lg:px-8 xl:px-32 mb-36 flex flex-col">
      <div className="relative w-full">
        <h1 className="absolute left-8 top-1/2 -translate-y-1/2 text-4xl font-bold text-white z-10">
          New Arrivals Collection
        </h1>
        <Image
          src="/slider3.jpg"
          alt=""
          width={1600}
          height={400}
          className="object-cover object-right w-full h-75 sm:h-100"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 mt-8 sm:grid-cols-2 lg:grid-cols-4 px-4">
        {products.data.map((product) => {
          const price = product.default_price as Stripe.Price | null;
          const mainImage = product.images[0] || "/product.webp";
          const secondImage = product.images[1] || mainImage;

          return (
            <Link
              href={`/products/${product.id}`}
              key={product.id}
              className="flex flex-col gap-4"
            >
              <div className="relative w-full h-80">
                <Image
                  src={mainImage}
                  alt={product.name || "Product image"}
                  fill
                  sizes="25vw"
                  className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
                />
                <Image
                  src={secondImage}
                  alt={`${product.name} hover image` || "Product image 2"}
                  fill
                  sizes="25vw"
                  className="absolute object-cover rounded-md"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex justify-between">
                  <span className="font-medium">{product.name}</span>
                  <span className="font-semibold text-sm">
                    $
                    {price && price.unit_amount
                      ? price.unit_amount / 100
                      : "0.00"}
                  </span>
                </div>
                {product.description && (
                  <p className="text-sm text-gray-500 line-clamp-2">
                    {product.description}
                  </p>
                )}
                <button className="text-sm mt-4 mx-0.5 p-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 hover:text-white cursor-pointer">
                  Add to cart
                </button>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default page;
