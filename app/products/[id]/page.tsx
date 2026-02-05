import React from "react";
import ProductDetails from "../../components/ProductDetails";
import { getProductById } from "@/app/lib/getProducts";
import Link from "next/link";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const product = await getProductById(Number(id));

  // If product is not found, show a user-friendly error page
  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Product Not Found
        </h1>
        <p className="text-gray-600 mb-8 text-center">
          Sorry, the product you&apos;re looking for is no longer available or
          doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return <ProductDetails product={product} />;
};

export default page;
