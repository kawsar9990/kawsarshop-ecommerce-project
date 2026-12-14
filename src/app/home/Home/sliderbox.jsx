"use client";

import { useEffect, useState } from "react";
import { useMainProduct } from "../../../context/ProductRender";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import Link from "next/link";
import { useLoader } from "../../../context/ItemLoaderContext";
import CategorySkeleton from "../../../Components/ui/Skeletons/CategoryBoxSkeleton";

function optimizeCategoryImg(url) {
  if (
    url &&
    url.includes("res.cloudinary.com") &&
    url.includes("/image/upload/") &&
    !url.includes("f_auto")
  ) {
    return url.replace(
      "/image/upload/",
      "/image/upload/f_auto,q_auto:good,c_limit,w_300/"
    );
  }
  return url;
}

const CATEGORIES = [
  {
    name: "Electronics",
    slideClass: "number-slide1",
    img: optimizeCategoryImg(
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797249600/1741660988059_ele_nzuptr.png"
    ),
  },
  {
    name: "Bags",
    slideClass: "number-slide2",
    img: optimizeCategoryImg(
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797249696/1741661045887_bag_iolg7y.png"
    ),
  },
  {
    name: "Footwear",
    slideClass: "number-slide3",
    img: optimizeCategoryImg(
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797249600/1741661061379_foot_qs6ybt.png"
    ),
  },
  {
    name: "Groceries",
    slideClass: "number-slide4",
    img: optimizeCategoryImg(
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797249600/1741661077633_gro_n5w356.png"
    ),
  },
  {
    name: "Jewellery",
    slideClass: "number-slide5",
    img: optimizeCategoryImg(
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797249603/1749273446706_jw_wqdkei.png"
    ),
  },
  {
    name: "Fashion",
    slideClass: "number-slide6",
    img: optimizeCategoryImg(
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797249604/1755610847575_file_1734525204708_fash_kdk3dm.png"
    ),
  },
  {
    name: "Beauty",
    slideClass: "number-slide7",
    img: optimizeCategoryImg(
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797249606/1759725032658_file_1734525255799_beauty_c6dk0l.png"
    ),
  },
  {
    name: "Wellness",
    slideClass: "number-slide8",
    img: optimizeCategoryImg(
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797249601/1741661105893_well_f0ikhl.png"
    ),
  },
];

export default function Sliderbox() {
  const [loading, setLoading] = useState(true);
  const { setCategory } = useMainProduct();
  const { showLoader, hideLoader } = useLoader();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, []);

  const handleLoading = () => {
    showLoader();
    window.setTimeout(() => {
      hideLoader();
    }, 300);
  };

  const [sliderRef] = useKeenSlider({
    loop: false,
    mode: "free-snap",
    slides: {
      perView: 8,
      spacing: 15,
    },
    breakpoints: {
      "(max-width: 1280px)": {
        slides: {
          perView: 8,
          spacing: 15,
        },
      },
      "(max-width: 1024px)": {
        slides: {
          perView: 5,
          spacing: 10,
        },
      },
      "(max-width: 540px)": {
        slides: {
          perView: 3,
          spacing: 8,
        },
      },
    },
  });

  return (
    <div className="z-0 cursor-pointer rounded-xl p-5">
      {loading ? (
        <CategorySkeleton />
      ) : (
        <div ref={sliderRef} className="keen-slider z-0 w-full">
          {CATEGORIES.map((item) => (
            <div
              key={item.name}
              className={`keen-slider__slide ${item.slideClass} flex w-full flex-col justify-between rounded-xl bg-white p-5 shadow-2xs`}
            >
              <Link
                href="/products"
                onClick={() => {
                  handleLoading();
                  setCategory(item.name);
                }}
              >
                <div className="flex flex-col items-center justify-center gap-2 p-2 text-center">
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <p className="text-[12px]">{item.name}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}