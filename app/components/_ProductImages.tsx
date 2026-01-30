import React from 'react'
import Image from "next/image";
import Stripe from 'stripe';

interface Props {
    product: Stripe.Product;
  }

const ProductImages = ({product}: Props) => {
  

  return (
    <>
      <div className="w-full  mb-4 ">
        <Image src={product.images[0]} alt={product.name} width={400} height={400} className=""/>
      </div>

      <div className="flex gap-1  sm:gap-8 cursor-pointer mb-4">
        <Image src={product.images[0]}  alt="" width={77} height={80} className=""/>
        <Image src={product.images[0]}  alt="" width={77} height={40} className=""/>
        <Image src={product.images[0]}  alt="" width={77} height={40} className=""/>
        <Image src={product.images[0]}  alt="" width={77} height={40} className=""/>
      </div>
    </>
  )
}

export default ProductImages
