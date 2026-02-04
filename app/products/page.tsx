"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { getProducts, Product } from "../lib/getProducts";

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const initialDisplayCount = 8;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const allProducts = await getProducts(15);
        setProducts(allProducts);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const displayedProducts = showAll
    ? products
    : products.slice(0, initialDisplayCount);
  const hasMoreProducts = products.length > initialDisplayCount;

  if (loading) {
    return (
      <div className="px-2 sm:px-4 lg:px-8 xl:px-32 mb-36 mt-8 flex flex-col">
        <h1 className="text-2xl">All Products</h1>
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-500">Loading products...</p>
        </div>
      </div>
    );
  }

  const filteredProduct = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="px-2 sm:px-4 lg:px-8 xl:px-32 mb-36 mt-8 flex flex-col">
      <h1 className="text-2xl">All Products</h1>

      {/* Search Bar */}
      <div className="flex justify-center">
        <input
          type="text"
          placeholder="Search Product by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="outline-0 p-3 h-10 w-full max-w-md my-4 rounded-md border border-gray-300 shadow-sm text-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredProduct.map((product) => {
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
                  alt={product.title || "Product image"}
                  fill
                  sizes="25vw"
                  className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
                />
                <Image
                  src={secondImage}
                  alt={`${product.title} hover image` || "Product image 2"}
                  fill
                  sizes="25vw"
                  className="absolute object-cover rounded-md"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex justify-between">
                  <span className="font-medium">{product.title}</span>
                  <span className="font-semibold text-sm">
                    ${product.price.toString()}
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

      {/* All Products Display */}
      <div className="grid grid-cols-1 gap-4 mt-4 sm:grid-cols-2 lg:grid-cols-4">
        {displayedProducts.map((product: Product) => {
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
                  alt={product.title || "Product image"}
                  fill
                  sizes="25vw"
                  className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
                />
                <Image
                  src={secondImage}
                  alt={`${product.title} hover image` || "Product image 2"}
                  fill
                  sizes="25vw"
                  className="absolute object-cover rounded-md"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex justify-between">
                  <span className="font-medium">{product.title}</span>
                  <span className="font-semibold text-sm">
                    ${product.price.toString()}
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

      {hasMoreProducts && !showAll && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setShowAll(true)}
            className="px-6 py-2 cursor-pointer  bg-gray-500 text-white rounded-sm hover:bg-gray-600 transition-colors"
          >
            Show All Products
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
