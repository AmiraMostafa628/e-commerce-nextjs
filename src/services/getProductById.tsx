import { productDetails } from "@/types/product";

export async function getProductById(id: number): Promise<productDetails> {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) throw new Error("Failed to fetch product");

  return response.json();
}
