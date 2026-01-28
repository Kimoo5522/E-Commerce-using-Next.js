import React, { Suspense } from "react";
import ProductList from "../components/ProductList";
import { wixClientServer } from "../lib/wixClientServer";

const ListPage = async ({ searchParams }: { searchParams: any }) => {
  const wixClient = await wixClientServer();

  // Get the category slug from searchParams
  const categorySlug = searchParams.cat || "all-products";

  return (
    <div>
      <h1 className="mt-12 text-xl font-semibold">Shoes for you</h1>
      <Suspense fallback={"loading..."}>
        <ProductList
          categoryId={categorySlug === "all-products" ? "" : categorySlug}
        />
      </Suspense>
    </div>
  );
};

export default ListPage;
