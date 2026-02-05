"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { getProducts, Product } from "../lib/getProducts";
import {
  getCategories,
  getProductsByCategory,
  getCategoryById,
  ProductCategory,
} from "../lib/getCategories";

interface PageProps {
  searchParams: Promise<{ category?: string }>;
}

const ProductsPage = ({ searchParams }: PageProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [categoryName, setCategoryName] = useState("All Products");
  const [isFromHomeCategory, setIsFromHomeCategory] = useState(false);
  const [resolvedCategory, setResolvedCategory] = useState<string | undefined>(
    undefined,
  );
  const initialDisplayCount = 8;

  // Resolve search params and check if user came from home page with a specific category
  useEffect(() => {
    const resolveParams = async () => {
      const params = await searchParams;
      setResolvedCategory(params.category);

      if (params.category) {
        setIsFromHomeCategory(true);
        const categoryId = parseInt(params.category, 10);
        if (!isNaN(categoryId)) {
          setSelectedCategory(categoryId);
          // Fetch category name
          const fetchCategoryName = async () => {
            try {
              const cat = await getCategoryById(categoryId);
              setCategoryName(cat.name || "Category");
            } catch (error) {
              console.error("Failed to fetch category name:", error);
              setCategoryName("Category");
            }
          };
          fetchCategoryName();
        }
      }
    };
    resolveParams();
  }, [searchParams]);

  // Fetch products based on selected category
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      // Get fresh selectedCategory from state directly
      const currentCategory = parseInt(resolvedCategory || "", 10);

      if (!isNaN(currentCategory) && currentCategory > 0) {
        const categoryProducts = await getProductsByCategory(currentCategory);
        setProducts(categoryProducts);
      } else {
        const allProducts = await getProducts(50);
        setProducts(allProducts);
      }
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  }, [resolvedCategory]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts, resolvedCategory]);

  // Handle category selection
  const handleCategorySelect = (categoryId: number | null, name: string) => {
    setSelectedCategory(categoryId);
    setCategoryName(name);
    setShowAll(false);
    setSearchTerm("");
  };

  // Filter products based on search term
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Determine which products to display
  const displayedProducts = showAll
    ? filteredProducts
    : filteredProducts.slice(0, initialDisplayCount);

  const hasMoreProducts = filteredProducts.length > initialDisplayCount;
  const hasSearchResults = filteredProducts.length > 0;

  const handleClearSearch = () => {
    setSearchTerm("");
  };

  const ProductCard = ({ product }: { product: Product }) => {
    const mainImage = product.images[0] || "/product.webp";
    const secondImage = product.images[1] || mainImage;

    return (
      <Link
        href={`/products/${product.id}`}
        key={product.id}
        className="flex flex-col gap-4 group"
      >
        <div className="relative w-full h-80 overflow-hidden rounded-md">
          <Image
            src={mainImage}
            alt={product.title || "Product image"}
            fill
            sizes="25vw"
            className="absolute object-cover rounded-md z-10 group-hover:opacity-0 transition-opacity duration-500 ease"
          />
          <Image
            src={secondImage}
            alt={`${product.title} hover image` || "Product image 2"}
            fill
            sizes="25vw"
            className="absolute object-cover rounded-md transition-transform duration-500 ease group-hover:scale-110"
          />
        </div>

        <div className="flex flex-col">
          <div className="flex justify-between items-start">
            <span className="font-medium text-base truncate pr-2">
              {product.title}
            </span>
            <span className="font-semibold text-base text-green-600 whitespace-nowrap">
              ${product.price.toString()}
            </span>
          </div>
          {product.description && (
            <p className="text-sm text-gray-500 line-clamp-2 mt-1">
              {product.description}
            </p>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              // Add to cart logic here
            }}
            className="text-sm mt-4 mx-0.5 p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 hover:text-white cursor-pointer transition-colors duration-200"
          >
            Add to cart
          </button>
        </div>
      </Link>
    );
  };

  if (loading) {
    return (
      <div className="px-2 sm:px-4 lg:px-8 xl:px-32 mb-36 mt-8 flex flex-col">
        <h1 className="text-2xl font-bold mb-6">{categoryName}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-gray-200 h-80 w-full rounded-md mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="px-2 sm:px-4 lg:px-8 xl:px-32 mb-36 mt-8 flex flex-col">
      {/* Page Title */}
      <h1 className="text-2xl font-bold mb-6">{categoryName}</h1>

      {/* Category Filter Tabs - Only show when NOT from home page with specific category */}
      {!isFromHomeCategory && (
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() =>
                handleCategorySelect(category.id, category.name || "Category")
              }
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors capitalize ${
                selectedCategory === category.id
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {category.name || "Unnamed"}
            </button>
          ))}
        </div>
      )}

      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Search Product by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="outline-0 p-3 h-10 w-full pr-10 rounded-md border border-gray-300 shadow-sm text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
          {searchTerm && (
            <button
              onClick={handleClearSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              aria-label="Clear search"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Search Results Info */}
      {searchTerm && (
        <div className="mb-4 text-gray-600">
          {hasSearchResults
            ? `Found ${filteredProducts.length} product${
                filteredProducts.length !== 1 ? "s" : ""
              } matching "${searchTerm}"`
            : `No products found matching "${searchTerm}"`}
        </div>
      )}

      {/* Products Grid */}
      {hasSearchResults ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-500 text-lg">
            {searchTerm
              ? "No products match your search. Try a different keyword."
              : "No products available in this category."}
          </p>
        </div>
      )}

      {/* Show All / Show Less Button */}
      {hasMoreProducts && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-2 cursor-pointer bg-gray-800 text-white rounded-sm hover:bg-gray-700 transition-colors"
          >
            {showAll
              ? `Show Less (${filteredProducts.length} products)`
              : `Show All Products (${filteredProducts.length})`}
          </button>
        </div>
      )}

      {/* Back to Top Button */}
      {showAll && filteredProducts.length > 8 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-blue-500 hover:text-blue-700 text-sm"
          >
            Back to top ↑
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
