import { productDetails } from "@/types/product";
import { getProducts } from "./getProduct";

export async function getProductsByCategory(
  category: string
): Promise<productDetails[]> {
  const products: productDetails[] = await getProducts();

  if (category === "clothing") {
    return products.filter((p) =>
      ["men's clothing", "women's clothing"].includes(p.category)
    );
  }

  return products.filter((p) => p.category === category);
}
