"use client";

import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";
import { useFetauredProducts } from "../../../hooks/useFeaturedProducts";
import SliderSkeleton from "../../../Components/ui/Skeletons/SliderSkeleton";
import useProductSlider from "../../../Components/ui/Slider/useProductSlider";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAlarmClock } from "@fortawesome/free-solid-svg-icons";

function cldCard(url, width = 320) {
  if (!url) return "";
  if (
    url.includes("res.cloudinary.com") &&
    url.includes("/image/upload/") &&
    !url.includes("f_auto")
  ) {
    return url.replace(
      "/image/upload/",
      `/image/upload/f_auto,q_auto:good,c_limit,w_${width}/`
    );
  }
  return url;
}

export default function FeaturedProducts() {
  const { products, dataloading } = useFetauredProducts();
  const visibleProducts = Array.isArray(products) ? products.slice(0, 10) : [];
  const sliderRef = useProductSlider(visibleProducts);

  return (
    <div className="relative p-5">
      {dataloading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6">
          <SliderSkeleton />
        </div>
      ) : (
        <div ref={sliderRef} key={visibleProducts.length} className="keen-slider">
          {visibleProducts.map((item) => {
            const ratingValue = parseFloat(item.ratestar) || 0;

            return (
              <div
                key={item._id}
                className="keen-slider__slide group mb-5 flex cursor-not-allowed flex-col justify-between rounded-lg bg-white shadow-lg"
              >
                <div>
                  <div className="relative overflow-hidden">
                    <Image
                      src={cldCard(item.image, 320)}
                      alt={item.name}
                      width={300}
                      height={200}
                      sizes="(max-width:640px) 50vw, (max-width:1024px) 25vw, 17vw"
                      className="h-[180px] w-full rounded object-cover transition-all duration-300 group-hover:scale-105"
                    />

                    {item.discountPercent ? (
                      <div className="absolute top-1 left-1 rounded-lg bg-red-600 p-1 text-xs font-bold text-white">
                        {item.discountPercent}
                      </div>
                    ) : null}
                  </div>

                  <div className="flex flex-grow flex-col gap-1 p-2">
                    <div className="truncate text-[10px] text-gray-400">
                      {item.catetitle}
                    </div>
                    <div
                      className="line-clamp-1 truncate text-sm font-semibold text-gray-900 md:text-base"
                      title={item.name}
                    >
                      {item.name}
                    </div>

                    <div className="flex flex-row items-center gap-3">
                      <Rating
                        name={`featured-rating-${item._id}`}
                        value={ratingValue}
                        readOnly
                        precision={0.5}
                        emptyIcon={
                          <StarIcon
                            style={{ opacity: 0.55 }}
                            fontSize="inherit"
                          />
                        }
                        sx={{ fontSize: "16px" }}
                      />
                      <p className="text-[13px] text-gray-500">
                        ({ratingValue.toFixed(1)})
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="text-gray-400 line-through">
                        ${item.oldprice}
                      </p>
                      <p className="font-semibold text-[#E2136E]">
                        ${item.price}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mb-2 p-2">
                  <button
                    type="button"
                    disabled
                    className="w-full cursor-not-allowed rounded-md bg-transparent p-1 text-center text-gray-400 outline-2"
                  >
                    <div className="flex flex-row items-center justify-center gap-3">
                      <p className="text-[10px]">
                        <FontAwesomeIcon icon={faAlarmClock} />
                      </p>
                      <p className="text-[10px] sm:text-[13px]">Comming Soon</p>
                    </div>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}