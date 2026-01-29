import Image from "next/image";
import Link from "next/link";
import { Stripe } from "stripe";

interface Props {
  products: Stripe.Product[];
}

const ProductList = ({ products }: Props) => {
  return (
    <div className="mt-12 flex gap-x-8 gap-y-16 justify-between flex-wrap">
      {products.map((product) => {
        const price = product.default_price as Stripe.Price;
        const mainImage = product.images[0] || "/product.webp";
        const secondImage = product.images[1] || mainImage;

        return (
          <Link
            href={`/products/${product.id}`}
            key={product.id}
            className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]"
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
            <div className="flex justify-between">
              <span className="font-medium">{product.name}</span>
              <span className="font-semibold">
                ${price.unit_amount ? price.unit_amount / 100 : "0.00"}
              </span>
            </div>

          </Link>
        );
      })}
    </div>
  );
};

export default ProductList;
