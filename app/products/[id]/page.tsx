import React from "react";
import { stripe } from "@/app/lib/stripe";
import ProductDetails from "../../components/ProductDetails";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const product = await stripe.products.retrieve(id, {
    expand: ["default_price"],
  });

  return <ProductDetails product={product} />;
};

export default page;
