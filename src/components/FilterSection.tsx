"use client";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import React from "react";

export default function FilterSection() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  function handleFilter(filter: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("price", filter);
    router.replace(`${pathname}?${params.toString()}`);
  }

  const priceRange = ["all", "low", "medium", "high"];

  const currentFilter = searchParams.get("price") ?? "all";

  return (
    <div className="flex flex-wrap gap-3 py-3 pe-2">
      {priceRange.map((p) => (
        <button
          key={p}
          onClick={() => handleFilter(p)}
          className={`btn btn-sm ${
            currentFilter === p
              ? "bg-[#E75552] text-white"
              : "bg-neutral-300 text-black"
          }`}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
