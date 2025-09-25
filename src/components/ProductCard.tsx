import { productDetails } from "@/types/product";
import Link from "next/link";
import React from "react";

export default function ProductCard(props: productDetails) {
  const { id, image, title, price, rating } = props;
  return (
    <div className="card w-[200px] bg-base-100 shadow-sm rounded-lg">
      <figure className="h-[180px] overflow-hidden rounded-lg">
        <img
          src={image}
          alt={title}
          className="w-[400px] h-[180px] object-contain"
        />
      </figure>
      <div className="py-3 px-2">
        <p className="clamp-2-lines text-[12px] font-bold me-auto">{title}</p>

        <div className="flex items-center gap-1 text-yellow-500 text-[14px] pt-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i}>{i < Math.round(rating.rate) ? "★" : "☆"}</span>
          ))}
          <span className="text-[10px] text-gray-500">({rating.count})</span>
        </div>

        <div className="flex pt-3 justify-between items-center">
          <span className="text-[12px] text-[#D4977F] me-2">
            {Math.round(price)}$
          </span>
          <Link
            href={`/products/${id}`}
            className="btn btn-xs text-white font-medium bg-[#E75552] text-xs"
          >
            More Info
          </Link>
        </div>
      </div>
    </div>
  );
}
