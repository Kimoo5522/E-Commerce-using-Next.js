import React from 'react'
import Image from "next/image";

const ProductImages = () => {
  return (
    <>
      <div className="w-full  mb-4 ">
        <Image src="/product2.webp" alt="" width={400} height={400} className=""/>
      </div>

      <div className="flex gap-2  sm:gap-8 cursor-pointer mb-4">
        <Image src="/product.webp" alt="" width={80} height={80} className=""/>
        <Image src="/product2.webp" alt="" width={80} height={40} className=""/>
        <Image src="/product.webp" alt="" width={80} height={40} className=""/>
        <Image src="/product2.webp" alt="" width={80} height={40} className=""/>
      </div>
    </>
  )
}

export default ProductImages
