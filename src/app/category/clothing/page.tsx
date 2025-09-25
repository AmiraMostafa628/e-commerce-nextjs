"use client";
import { useQuery } from "@tanstack/react-query";
import { getProductsByCategory } from "@/services/getProductByCategory";
import ProductCard from "@/components/ProductCard";
import { productDetails } from "@/types/product";

export default function ClothingPage() {
  const {
    data = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products", "clothing"],
    queryFn: () => getProductsByCategory("clothing"),
  });

  if (isLoading) return <p>Loading Clothing...</p>;
  if (error) return <p>Error loading products</p>;

  return (
    <div className="grid grid-cols-2 items-center sm:grid-cols-3 ">
      {data.map((p: productDetails) => (
        <ProductCard key={p.id} {...p} />
      ))}
    </div>
  );
}
