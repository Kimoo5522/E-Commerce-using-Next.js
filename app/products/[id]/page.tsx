import React from "react";
import ProductDetails from "../../components/ProductDetails";
import { getProductById } from "@/app/lib/getProducts";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const product = await getProductById(Number(id));

  return <ProductDetails product={product} />;
};

export default page;
