import { Suspense } from "react";
import Categories from "./components/Categories";
import NewArrivals from "./components/NewArrivals";
import ProductList from "./components/ProductList";
import Slider from "./components/Slider";
import { getProducts } from "./lib/getProducts";
import { getCategories } from "./lib/getCategories";

const HomePage = async () => {
  const products = await getProducts(20);
  const categories = await getCategories(10);

  return (
    <div className="">
      <Slider />
      <div className="mt-24 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64">
        <h1 className="text-2xl font-bold mb-6">Featured Products</h1>
        <Suspense fallback={"loading"}>
          <ProductList products={products} />
        </Suspense>
      </div>

      <div className="mt-24">
        <h1 className="text-2xl font-bold mt-24 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 mb-8">
          Shop by Category
        </h1>
        <Suspense fallback={"loading"}>
          <Categories categories={categories} />
        </Suspense>
      </div>

      <div className="mt-24 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64">
        <h1 className="text-2xl font-bold mb-6">New Arrivals</h1>
        <NewArrivals products={products} />
      </div>
    </div>
  );
};

export default HomePage;
