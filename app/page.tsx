// import { useContext, useEffect } from "react";
import { Suspense } from "react";
import Categories from "./components/Categories";
import NewArrivals from "./components/NewArrivals";
import ProductList from "./components/ProductList";
import Slider from "./components/Slider";
// import { wixClientServer } from "./lib/wixClientServer";
// import { useWixClient } from "./hooks/useWixClient";

const HomePage = async () => {
  // const wixClient = useWixClient();

  // useEffect(() => {
  //   const getProducts = async () => {
  //     const res = await wixClient.products.queryProducts().find();
  //     console.log(res);
  //   };

  //   getProducts();
  // }, [wixClient]);

  return (
    <div className="">
      <Slider />
      <div className="mt-24 px-4 md:px8 lg:px-16 xl:px-32 2xl:px-64">
        <h1 className="text-2xl">Featured Products</h1>
        <Suspense fallback={"loading"}>
          <ProductList
            categoryId={process.env.FEATURED_PRODUCTS_CATEGORY_ID!}
            limit={4}
          />
        </Suspense>
      </div>

      <div className="mt-24 ">
        <h1 className="text-2xl mt-24 px-4 md:px8 lg:px-16 xl:px-32 2xl:px-64 mb-8">
          Categories
        </h1>
        <Suspense fallback={"loading"}>
          <Categories />
        </Suspense>
      </div>

      <div className="mt-24 px-4 md:px8 lg:px-16 xl:px-32 2xl:px-64">
        <h1 className="">New Arrivals</h1>
        <NewArrivals />
      </div>
    </div>
  );
};

export default HomePage;
