import cartProduct from "@/types/cartProduct";
import { productDetails } from "@/types/product";
import { getProducts } from "./getProduct";

export async function getCartWithProducts(): Promise<cartProduct[]> {
  const cartRes = await fetch("https://fakestoreapi.com/carts/1", {
    cache: "no-store",
  });
  const cart = await cartRes.json();

  const products: productDetails[] = await getProducts();

  return cart.products.map((item: any) => {
    const product = products.find((p) => p.id === item.productId);
    return {
      ...product,
      quantity: item.quantity,
    };
  });
}
