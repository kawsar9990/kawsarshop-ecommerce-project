"use client";

import Link from "next/link";
import ElectronicsProduct from "./Products";
import { useMainProduct } from "../../../context/ProductRender";
import { useScrollRestoration } from "../../../hooks/useScrollRestoration";

export default function ElectronicsPage() {
  const { setCategory } = useMainProduct();
  const { saveScrollPos } = useScrollRestoration();

  return (
    <section className="bg-[#FFF2F8]">
      <div className="flex flex-col">
        <div className="flex items-center justify-between p-5">
          <h2 className="text-lg font-semibold md:text-xl">
            Electronics Products
          </h2>
          <Link
            href="/products"
            onClick={() => saveScrollPos(() => setCategory("Electronics"))}
            className="rounded-lg bg-gray-100 p-2 font-bold transition-colors hover:bg-gray-200"
          >
            <div className="flex items-center gap-2">
              <span>View All</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                />
              </svg>
            </div>
          </Link>
        </div>

        <div>
          <ElectronicsProduct onProductClick={() => saveScrollPos()} />
        </div>
      </div>
    </section>
  );
}