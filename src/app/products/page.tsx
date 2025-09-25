import FilterSection from "@/components/FilterSection";
import ProductsList from "@/components/ProductsList";
import { Suspense } from "react";

interface Props {
  searchParams: Promise<{ price: string }>;
}

// Incremental Static Regeneration Page
export const revalidate = 10;

export default async function Product({ searchParams }: Props) {
  const { price } = await searchParams;

  let priceValue = price ?? "all";

  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center h-100 text-red-500">
          Loading products...
        </div>
      }
    >
      <div className="flex flex-col items-center ">
        <div className="ms-auto py-3">
          <FilterSection />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10">
          <ProductsList priceValue={priceValue} />
        </div>
      </div>
    </Suspense>
  );
}
