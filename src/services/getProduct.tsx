import { productDetails } from "@/types/product";

export async function getProducts(): Promise<productDetails[]> {
  const response = await fetch("https://fakestoreapi.com/products", {
    cache: "no-store",
  });

  if (!response.ok) throw new Error("Failed to fetch products");

  return response.json();
}
