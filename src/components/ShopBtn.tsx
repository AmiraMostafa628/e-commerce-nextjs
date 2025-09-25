"use client";
import Link from "next/link";
import React from "react";

export default function ShopBtn() {
  return (
    <Link
      href="/products"
      className="mt-4 bg-[#E75552] hover:bg-[#C9443F] text-white px-4 py-2 rounded"
    >
      Shop Now
    </Link>
  );
}
