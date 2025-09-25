"use client";
import { getProductById } from "@/services/getProductById";
import { productDetails } from "@/types/product";
import { useQuery } from "@tanstack/react-query";
import React, { use } from "react";

interface Props {
  params: Promise<{
    productid: string;
  }>;
}

export async function generatMetaData({ params }: Props) {
  const { productid } = use(params);
  const id = Number(productid);

  const product: productDetails = await getProductById(id);

  return {
    title: product.title,
  };
}

export default function ProductDetails({ params }: Props) {
  const { productid } = use(params);
  const id = Number(productid);

  const {
    data: product,
    isLoading,
    error,
  } = useQuery<productDetails>({
    queryKey: ["products", id],
    queryFn: () => getProductById(id),
  });
  if (isLoading)
    return (
      <p className="flex justify-center items-center h-100 text-red-500">
        Loading...
      </p>
    );
  if (error || !product)
    return (
      <p className="flex justify-center items-center h-100 text-red-800">
        Failed to load product.
      </p>
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 pe-10 bg-[#FBE9E6] min-h-[calc(100vh-57px)]">
      <div className=" flex items-center">
        <img
          src={product.image}
          alt={product.title}
          className="w-full max-w-sm h-[300px] object-contain rounded-lg"
        />
      </div>
      <div className="flex flex-col justify-center">
        <div>
          <h2 className="text-xl font-bold text-[#2F2F2F] mb-2">
            {product.title}
          </h2>
          <p className="text-sm text-[#6B4F4F] mb-4">{product.description}</p>

          <div className="flex gap-4">
            <span className="inline-block bg-[#F2B8B5] text-[#A94442] text-xs px-3 py-1 rounded-full">
              {product.category}
            </span>
            <div className="text-yellow-500 text-[14px]">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i}>
                  {i < Math.round(product.rating.rate) ? "★" : "☆"}
                </span>
              ))}
              <span className="text-[10px] text-gray-500">
                ({product.rating.count} items )
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 ">
          <span className="text-lg font-semibold text-[#E75552]">
            {Math.round(product.price)}$
          </span>

          <button className="btn btn-sm bg-[#E75552] text-white hover:bg-[#C9443F]">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
