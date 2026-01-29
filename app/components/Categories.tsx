import React from "react";
import Image from "next/image";
import Link from "next/link";

// Product type returned from productsV3
type Product = {
  _id: string;
  name: string;
  slug: string;
  collectionIds?: string[];
  media?: {
    mainMedia?: { image?: { url: string } };
  };
};

// Category type derived from products
type Category = {
  id: string;
  name: string;
  slug: string;
  image?: string;
};

// Type for productsV3 client
interface ProductsV3Client {
  queryProducts: (params: {
    paging: { limit: number };
  }) => Promise<{ items: Product[] }>;
}

const Categories = async () => {
  // Step 1: Get Wix client
  const wixClient = await wixClientServer();

  // Step 2: Runtime check to avoid TS error
  if (!wixClient || !wixClient.productsV3) {
    console.error("productsV3 is undefined! Cannot fetch products.");
    return <p className="mt-12 text-center">Categories cannot be loaded.</p>;
  }

  // Step 3: Assign productsV3 with proper type
  const productsV3: ProductsV3Client = wixClient.productsV3;

  // Step 4: Fetch products
  const res = await productsV3.queryProducts({ paging: { limit: 100 } });
  const products: Product[] = res.items || [];

  if (products.length === 0) {
    return <p className="mt-12 text-center">No categories found.</p>;
  }

  // Step 5: Derive categories from product collectionIds
  const categoriesMap: Record<string, Category> = {};

  products.forEach((product) => {
    product.collectionIds?.forEach((id) => {
      if (!categoriesMap[id]) {
        categoriesMap[id] = {
          id,
          name: product.name,
          slug: product.slug,
          image: product.media?.mainMedia?.image?.url,
        };
      }
    });
  });

  const categories = Object.values(categoriesMap);

  // Step 6: Render categories
  return (
    <div className="px-2 overflow-x-scroll scrollbar-hide">
      <div className="flex gap-4 md:gap-8">
        {categories.map((category) => (
          <Link
            href={`/list?cat=${category.slug}`}
            key={category.id}
            className="shrink-0 w-full sm:w-1/2 lg:w-1/4 xl:w-1/6"
          >
            <div className="relative bg-red-500 h-90">
              <Image
                src={category.image || "/product.webp"}
                alt={category.name}
                fill
                sizes="22vw"
              />
            </div>
            <h1 className="mt-6 px-4 md:px-8 xl:px-14 tracking-wide">
              {category.name}
            </h1>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
