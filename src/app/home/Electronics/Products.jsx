"use client";

import { useState } from "react";
import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";
import { useHomeProducts } from "../../../hooks/useHomeProducts";
import SliderSkeleton from "../../../Components/ui/Skeletons/SliderSkeleton";
import { useLoader } from "../../../context/ItemLoaderContext";
import useProductSlider from "../../../Components/ui/Slider/useProductSlider";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { toggleWishlistAction } from "@/src/redux/slices/wishlistSlice";
import notify from "@/src/utils/toast";
import { useAuth } from "@/src/context/AuthContext";
import LoginPopup from "@/src/features/auth/Login";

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

export default function ElectronicsProduct({ onProductClick }) {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { wishlistItems } = useSelector((state) => state.wishlist);
  const { products, dataloading } = useHomeProducts("Electronics");
  const visibleProducts = Array.isArray(products) ? products.slice(0, 10) : [];
  const sliderRef = useProductSlider(visibleProducts);
  const { showLoader, hideLoader } = useLoader();
  const [openLogin, setOpenLogin] = useState(false);

  const handleWishlistToggle = async (item) => {
    if (!user) {
      setOpenLogin(true);
      return;
    }
    const currentUserId = user.id || user._id;
    if (!currentUserId) {
      notify.error("User ID missing. Please login again.");
      return;
    }
    const isLiked = wishlistItems.some((w) => w._id === item._id);
    showLoader();
    try {
      await dispatch(
        toggleWishlistAction({
          userId: currentUserId,
          product: item,
        })
      ).unwrap();

      if (!isLiked) {
        notify.success("Item added to wishlist!");
      } else {
        notify.error("Item removed from wishlist!");
      }
    } catch {
      notify.error("Something went wrong!");
    } finally {
      hideLoader();
    }
  };

  return (
    <div className="relative p-5">
      <LoginPopup open={openLogin} setOpen={setOpenLogin} />

      {dataloading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6">
          <SliderSkeleton />
        </div>
      ) : (
        <div ref={sliderRef} key={visibleProducts.length} className="keen-slider">
          {visibleProducts.map((item) => {
            const ratingValue = parseFloat(item.ratestar) || 0;
            const isWishlisted = wishlistItems.some((w) => w._id === item._id);

            return (
              <div
                key={item._id}
                className="keen-slider__slide group mb-5 flex cursor-pointer flex-col justify-between rounded-lg bg-white shadow-lg"
              >
                <div>
                  <div className="relative overflow-hidden">
                    <Link href={`/product/${item._id}`} onClick={onProductClick}>
                      <Image
                        src={cldCard(item.image, 320)}
                        alt={item.name}
                        width={300}
                        height={200}
                        sizes="(max-width:640px) 50vw, (max-width:1024px) 25vw, 17vw"
                        className="h-[180px] w-full rounded object-cover transition-all duration-300 group-hover:scale-110"
                      />
                    </Link>

                    {item.discountPercent ? (
                      <div className="absolute top-1 left-1 rounded-lg bg-red-600 p-1 text-xs font-bold text-white">
                        {item.discountPercent}
                      </div>
                    ) : null}

                    <div className="absolute top-2 right-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="hidden flex-col gap-1 xl:flex">
                        <div className="flex items-center justify-center rounded-full bg-white p-1 font-black hover:bg-red-600 hover:text-white">
                          <button
                            type="button"
                            aria-label="Toggle wishlist"
                            className="cursor-pointer"
                            onClick={() => handleWishlistToggle(item)}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill={isWishlisted ? "#ef4444" : "none"}
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke={isWishlisted ? "#ef4444" : "currentColor"}
                              className="size-4"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Link href={`/product/${item._id}`} onClick={onProductClick}>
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
                          name={`electronics-rating-${item._id}`}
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
                  </Link>
                </div>

                <Link href={`/product/${item._id}`} onClick={onProductClick}>
                  <div className="mb-2 p-2">
                    <button
                      type="button"
                      className="w-full cursor-pointer rounded-md bg-transparent p-1 text-center text-[#E2136E] outline-2 outline-red-600 hover:bg-black hover:text-white hover:outline-0"
                    >
                      <div className="flex flex-row items-center justify-center gap-3">
                        <p className="text-[10px]">
                          <FontAwesomeIcon icon={faCartShopping} />
                        </p>
                        <p className="text-[10px] sm:text-[13px]">Add To Cart</p>
                      </div>
                    </button>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}