"use client";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "./ProductCard";
import { getProducts } from "@/services/getProduct";
import { productDetails } from "@/types/product";

interface Props {
  priceValue: string;
}

export default function ProductsList({ priceValue }: Props) {
  const {
    data = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const filteredPrice = data.filter((item: productDetails) => {
    if (priceValue === "low") return item.price >= 0 && item.price <= 50;
    if (priceValue === "medium") return item.price > 50 && item.price <= 200;
    if (priceValue === "high") return item.price > 200;
    return true;
  });

  if (error)
    return <p className="text-center text-red-500">Error loading products</p>;

  return (
    <>
      {filteredPrice.map((p: productDetails) => (
        <ProductCard key={p.id} {...p} />
      ))}
    </>
  );
}
