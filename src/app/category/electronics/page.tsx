"use client";
import { useQuery } from "@tanstack/react-query";
import { getProductsByCategory } from "@/services/getProductByCategory";
import ProductCard from "@/components/ProductCard";
import { productDetails } from "@/types/product";

export default function ElectronicsPage() {
  const {
    data = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products", "electronics"],
    queryFn: () => getProductsByCategory("electronics"),
  });

  if (isLoading) return <p className="text-center">Loading electronics...</p>;
  if (error)
    return <p className="text-center text-red-500">Error loading products</p>;

  return (
    <div className="grid grid-cols-2 items-center sm:grid-cols-3 ">
      {data.map((p: productDetails) => (
        <ProductCard key={p.id} {...p} />
      ))}
    </div>
  );
}
