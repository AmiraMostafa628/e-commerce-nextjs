"use client";
import { useQuery } from "@tanstack/react-query";
import { signIn, useSession } from "next-auth/react";
import cartProduct from "@/types/cartProduct";
import { getCartWithProducts } from "@/services/getCartWithProduct";
import Link from "next/link";

export default function CartPage() {
  const { status } = useSession();

  const {
    data = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["cart"],
    queryFn: getCartWithProducts,
    enabled: status === "authenticated",
  });

  if (status === "loading") return <p>Checking authentication...</p>;

  if (status === "unauthenticated") {
    return (
      <div className="flex flex-col justify-center items-center h-100 py-10">
        <p className="mb-4">Please login to view your cart.</p>
        <button
          onClick={() => signIn(undefined, { callbackUrl: "/cart" })}
          className="bg-[#E75552] text-white px-4 py-2 rounded"
        >
          Login with Google or Facebook
        </button>
      </div>
    );
  }
  if (isLoading)
    return (
      <p className="flex justify-center items-center h-100 text-red-500">
        Loading cart...
      </p>
    );

  if (error)
    return (
      <p className="flex justify-center items-center h-100 text-red-800">
        Error loading cart
      </p>
    );

  return (
    <div className="m-8">
      <h1 className="text-2xl font-bold mb-6">🛒 Your Cart</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {data.map((item: cartProduct) => (
          <div
            key={item.id}
            className="bg-[#FBE9E6] rounded-lg shadow-md p-4 flex flex-col hover:shadow-lg transition-shadow"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-32 object-contain mb-4"
            />
            <h2 className="font-semibold text-md mb-2">{item.title}</h2>
            <div className="text-xs text-gray-600 mb-1">
              <span className="font-medium">Price:</span> ${item.price}
            </div>
            <div className="text-xs text-gray-600 mb-1">
              <span className="font-medium">Quantity:</span> {item.quantity}
            </div>
            <div className="mt-2 flex justify-between">
              <span className="text-xs font-bold text-[#E75552] ">
                {" "}
                Total: ${item.price * item.quantity}
              </span>
              <Link
                href={`/products/${item.id}`}
                className="btn btn-xs text-white bg-[#E75552] text-xs"
              >
                More Info
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
