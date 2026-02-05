import { getProducts } from "../lib/getProducts";
import NewArrivalsClient from "./NewArrivalsClient";

const NewArrivalsPageWrapper = async () => {
  const products = await getProducts(20);
  return <NewArrivalsClient products={products} />;
};

export default NewArrivalsPageWrapper;
