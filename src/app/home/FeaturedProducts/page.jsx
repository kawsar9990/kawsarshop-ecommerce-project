"use client";

import FeaturedProducts from "./Products";

export default function FeaturedPage() {
  return (
    <section className="bg-[#FFF2F8]">
      <div className="flex flex-col">
        <div className="flex items-center justify-between p-5">
          <h2 className="text-[13px] font-semibold md:text-xl">
            Featured Products
          </h2>
          <button
            type="button"
            disabled
            className="flex cursor-not-allowed items-center gap-2 rounded-lg bg-gray-100 p-2 font-bold text-gray-500"
          >
            <span className="text-[10px] md:text-[15px]">Comming Soon</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
              />
            </svg>
          </button>
        </div>

        <div>
          <FeaturedProducts />
        </div>
      </div>
    </section>
  );
}