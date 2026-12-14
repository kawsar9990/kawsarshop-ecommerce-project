"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { useMainProduct } from "../../../context/ProductRender";
import { useLoader } from "../../../context/ItemLoaderContext";
import FirstBannerSkeleton from "../../../Components/ui/Skeletons/FirstBannerSkeleton";

function cld(url, width = 600) {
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

const SLIDER_ITEMS = [
  {
    id: 1, 
    image:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1765904332/d3_e7xsgf.png",
    name: "New Trend Men T-Shirt",
    price: 1500,
    category: "Fashion",
    bg: "from-purple-700 to-indigo-600",
  },
  {
    id: 2, 
    image:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1765904352/e5_ohz2ps.png",
    name: "Apple iPhone 16 Pro Max",
    price: 200000,
    category: "Electronics",
    bg: "from-orange-500 to-red-600",
  },
  {
    id: 3, 
    image:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1765904029/pngwing.com_dpaifj.png",
    name: "New Trend Router",
    price: 4000,
    category: "Electronics",
    bg: "from-pink-500 to-rose-600",
  },
];

const SIDE_PROMOS = [
  {
    id: "side-1", 
    image:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1765904394/Pngtree_black_smartwatch_with_colorful_display_23258636_ldcnsg.png",
    title: "By The Men Smart England Watch",
    price: 5000,
    category: "Fashion",
    bgClass: "bg-[#CFE9F6]",
  },
  {
    id: "side-2", 
    image:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1765904419/68e67c8e585f9_dftgqk.png",
    title: "By The Men Smart England Watch",
    price: 5000,
    category: "Fashion",
    bgClass: "bg-[#DCDDF2]",
  },
];

export default function Slider() {
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  const { setCategory } = useMainProduct();
  const { showLoader, hideLoader } = useLoader();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => window.clearTimeout(timer);
  }, []);

  const handleLoading = () => {
    showLoader();
    window.setTimeout(() => {
      hideLoader();
    }, 300);
  };

  const [sliderRef] = useKeenSlider({
    loop: true,
    mode: "snap",
    slides: {
      perView: 1,
    },
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    created(sl) {
      const interval = window.setInterval(() => {
        sl.next();
      }, 4000);
      sl.on("destroyed", () => {
        window.clearInterval(interval);
      });
    },
  });

  return (
    <section className="overflow-hidden">
      {loading ? (
        <FirstBannerSkeleton />
      ) : (
        <div className="grid w-full grid-cols-1 items-start gap-4 md:items-center lg:grid-cols-2">
       
          <div>
            <div ref={sliderRef} className="keen-slider">
              {SLIDER_ITEMS.map((item, idx) => {
                const isActive = currentSlide === idx;
                return (
                  <div key={item.id} className="keen-slider__slide p-5">
                    <div
                      className={`flex h-[200px] w-full flex-row items-center justify-between overflow-hidden rounded-md bg-gradient-to-r p-3 shadow-xl md:p-10 lg:h-[300px] ${item.bg}`}
                    >
                      <img
                        src={cld(item.image, 450)}
                        alt={item.name}
                        loading={idx === 0 ? "eager" : "lazy"}
                        fetchPriority={idx === 0 ? "high" : "auto"}
                        decoding="async"
                        className={`w-30 object-cover transition-all duration-500 sm:w-40 ${
                          isActive
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-4 opacity-80"
                        }`}
                      />

                      <div
                        className={`text-white transition-all duration-500 ${
                          isActive
                            ? "translate-x-0 opacity-100"
                            : "translate-x-4 opacity-80"
                        }`}
                      >
                        <h2 className="font-bold text-black">{item.name}</h2>
                        <p className="pb-5 font-bold text-white">
                          Price: ${item.price}
                        </p>
                        <Link
                          href="/products"
                          onClick={() => {
                            setCategory(item.category);
                            handleLoading();
                          }}
                          className="rounded-lg bg-white px-5 py-2 font-bold text-black transition-transform hover:scale-[1.02]"
                        >
                          Buy Now
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

      
          <div className="flex flex-col justify-around p-3 md:flex-row md:gap-3 lg:flex-col xl:justify-between">
            {SIDE_PROMOS.map((promo, index) => (
              <div
                key={promo.id}
                className={`${promo.bgClass} rounded-lg ${
                  index === 0 ? "mb-5 md:mb-0" : ""
                }`}
              >
                <div className="p-3">
                  <div className="flex w-full items-center justify-between">
                    <div className="w-1/2">
                      <img
                        src={cld(promo.image, 260)}
                        alt={promo.title}
                        loading="lazy"
                        decoding="async"
                        className="w-30 object-contain"
                      />
                    </div>
                    <div className="w-1/2">
                      <div className="font-semibold text-black">
                        {promo.title}
                      </div>
                      <div className="font-bold text-orange-600">
                        ${promo.price}
                      </div>
                      <Link
                        href="/products"
                        onClick={() => {
                          setCategory(promo.category);
                          handleLoading();
                        }}
                        className="cursor-pointer font-bold uppercase underline hover:text-orange-600"
                      >
                        Shop now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}