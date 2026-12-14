"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { useLoader } from "../../../context/ItemLoaderContext";
import ShopBoxSkeleton from "../../../Components/ui/Skeletons/ShopBoxSkeleton";

function cld(url, width = 240) {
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

const SHOP_BOX_ITEMS = [
  {
    id: 1, 
    image:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1765903906/pngimg.com_-_iphone17_PNG42_t0z0hv.png",
    name: "Iphone 16 pro",
    price: 2000,
    bg: "from-pink-500 to-fuchsia-700",
  },
  {
    id: 2, 
    image:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1765903962/pngimg.com_-_laptop_PNG5872_zqw0ne.png",
    name: "Samsung A5 Monitor",
    price: 1000,
    bg: "from-rose-200 to-pink-400",
  },
  {
    id: 3, 
    image:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1765903970/pngwing.com_2_hcoge6.png",
    name: "Machbook Z5 Ultra",
    price: 2500,
    bg: "from-green-200 to-emerald-400",
  },
  {
    id: 4, 
    image:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1765904029/pngwing.com_dpaifj.png",
    name: "Samsung XZ Router",
    price: 200,
    bg: "from-amber-200 to-orange-500",
  },
];

export default function ShopBox() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { showLoader, hideLoader } = useLoader();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => window.clearTimeout(timer);
  }, []);

  const [sliderRef] = useKeenSlider({
    slides: { perView: 1, spacing: 10 },
    breakpoints: {
      "(min-width: 768px)": {
        slides: { perView: 3, spacing: 10 },
      },
      "(min-width: 1024px)": {
        slides: { perView: 2, spacing: 10 },
      },
      "(min-width: 1280px)": {
        slides: { perView: 4, spacing: 10 },
      },
    },
  });

  const handleLoading = () => {
    showLoader();
    window.setTimeout(() => {
      hideLoader();
      router.push("/products");
    }, 300);
  };

  if (loading) return <ShopBoxSkeleton />;

  return (
    <section className="pt-10 xl:pt-2">
      <div ref={sliderRef} className="keen-slider px-3">
        {SHOP_BOX_ITEMS.map((item) => (
          <div key={item.id} className="keen-slider__slide xl:pr-5">
            <div
              className={`h-40 rounded-lg bg-gradient-to-r p-2 ${item.bg}`}
            >
              <div className="flex items-center justify-center px-5 py-5">
                <div className="w-1/2">
                  <img
                    src={cld(item.image, 240)}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="w-20 object-contain md:w-24"
                  />
                </div>
                <div className="w-1/2">
                  <div className="font-semibold text-black">{item.name}</div>
                  <div className="font-bold text-white">${item.price}</div>
                  <button
                    type="button"
                    onClick={handleLoading}
                    className="cursor-pointer font-bold text-white uppercase underline hover:text-orange-600"
                  >
                    Shop now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}