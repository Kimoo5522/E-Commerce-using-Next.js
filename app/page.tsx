import { Suspense } from "react";
import Categories from "./components/Categories";
import NewArrivals from "./components/NewArrivals";
import ProductList from "./components/ProductList";
import Slider from "./components/Slider";
import { stripe } from "./lib/stripe";

const HomePage = async () => {
  const products = await stripe.products.list({
    expand: ["data.default_price"],
    limit: 20,
  });

  return (
    <div className="">
      <Slider />
      <div className="mt-24 px-4 md:px8 lg:px-16 xl:px-32 2xl:px-64">
        <h1 className="text-2xl">Featured Products</h1>
        <Suspense fallback={"loading"}>
          <ProductList products={products.data} />
        </Suspense>
      </div>

      <div className="mt-24 ">
        <h1 className="text-2xl mt-24 px-4 md:px8 lg:px-16 xl:px-32 2xl:px-64 mb-8">
          Categories
        </h1>
        <Suspense fallback={"loading"}>
          <Categories products={products.data}/>
        </Suspense>
      </div>

      <div className="mt-24 px-4 md:px8 lg:px-16 xl:px-32 2xl:px-64">
        <h1 className="text-2xl">New Arrivals</h1>
        <NewArrivals products={products.data}/>
      </div>
    </div>
  );
};

export default HomePage;
