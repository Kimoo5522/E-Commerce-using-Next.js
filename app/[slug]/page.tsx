import React from "react";
import ProductImages from "../components/ProductImages";
import Add from "../components/Add";

const page = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:gap-8 sm:px-32 mb-24">
      {/* Image Section */}
      <div className="flex flex-col gap-2  ">
        <ProductImages />
      </div>

      {/* Text Section */}
      <div className="p-4 w-1/2">
        <h1 className="text-xl font-semibold mb-2">Product Name</h1>
        <p className="font-semibold mb-2">$39.99</p>
        <div className="flex gap-2 justify-between flex-wrap">
          <div>
            <p className="mr-4 ">Size:</p>
          </div>
          <div className="flex gap-2">
            <p className="w-8 h-6 text-center cursor-pointer rounded-md ring-1 ring-black">
              XS
            </p>
            <p className="w-8 h-6 text-center cursor-pointer rounded-md ring-1 ring-black">
              S
            </p>
            <p className="w-8 h-6 text-center cursor-pointer rounded-md ring-1 ring-black">
              M
            </p>
            <p className="w-8 h-6 text-center cursor-pointer rounded-md ring-1 ring-black">
              L
            </p>
            <p className="w-8 h-6 text-center cursor-pointer rounded-md ring-1 ring-black">
              XL
            </p>
          </div>

          <div className="h-1 bg-gray-600  " />
          <Add />
          <div className="h-1 bg-gray-600  " />
          
          <div >
            <div className="my-4">
              <h1 className="font-semibold">Product Details</h1>
              <p>
                Short dress with a plunging V-neckline and tie detail. Wide
                sleeves falling below the elbow. Contrast bead details.
                Invisible back zip fastening.
              </p>
            </div>

            <div className="h-px bg-gray-300"></div>

            <div className="my-4">
              <h1 className="font-semibold">Product Details</h1>
              <p>
                Short dress with a plunging V-neckline and tie detail. Wide
                sleeves falling below the elbow. Contrast bead details.
                Invisible back zip fastening.
              </p>
            </div>

            <div className="h-px bg-gray-300"></div>

            <div className="my-4">
              <h1 className="font-semibold">Product Details</h1>
              <p>
                Short dress with a plunging V-neckline and tie detail. Wide
                sleeves falling below the elbow. Contrast bead details.
                Invisible back zip fastening.
              </p>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
