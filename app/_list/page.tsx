import React, { Suspense } from "react";
import ProductList from "../components/ProductList";
import { stripe } from "../lib/stripe";

const ListPage = async ({ searchParams }: { searchParams: any }) => {
  // Get the category filter from searchParams
  const categoryFilter = searchParams.cat || "all-products";

  // Fetch all products from Stripe
  const products = await stripe.products.list({
    expand: ["data.default_price"],
    limit: 20,
  });

  // Filter products by category if specified
  let filteredProducts = products.data;
  if (categoryFilter !== "all-products") {
    filteredProducts = products.data.filter(
      (product) =>
        product.metadata?.category?.toLowerCase() ===
        categoryFilter.toLowerCase(),
    );
  }

  return (
    <div className="px-4 md:px8 lg:px-16 xl:px-32 2xl:px-64">
      <h1 className="mt-12 text-2xl font-semibold">
        {categoryFilter === "all-products" ? "All Products" : categoryFilter}
      </h1>
      <Suspense fallback={"loading..."}>
        <ProductList products={filteredProducts} />
      </Suspense>
    </div>
  );
};

export default ListPage;
