"use client";

import { useEffect, useState } from "react";
import BannerSkeleton from "../../../Components/ui/Skeletons/BannerSkeleton";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

function optimizeBannerSrc(url) {
  if (
    url &&
    url.includes("res.cloudinary.com") &&
    url.includes("/image/upload/") &&
    !url.includes("f_auto")
  ) {
    return url.replace(
      "/image/upload/",
      "/image/upload/f_auto,q_auto:best,c_limit,w_1400/"
    );
  }
  return url;
}

const SLIDES = [
  {
    id: "slide-1",
    className: "number-slide3",
    alt: "Featured store promotion banner 1",
    src: optimizeBannerSrc(
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797249053/1751685130717_NewProject_8_lykyhk.jpg"
    ),
  },
  {
    id: "slide-2",
    className: "number-slide7",
    alt: "Featured store promotion banner 2",
    src: optimizeBannerSrc(
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797249053/1759938778050_30745_yqxz1j.jpg"
    ),
  },
  {
    id: "slide-3",
    className: "number-slide4",
    alt: "Featured store promotion banner 3",
    src: optimizeBannerSrc(
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797249052/1748955932914_NewProject_1_x6bzag.jpg"
    ),
  },
  {
    id: "slide-4",
    className: "number-slide5",
    alt: "Featured store promotion banner 4",
    src: optimizeBannerSrc(
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797249053/1751685130717_NewProject_8_lykyhk.jpg"
    ),
  },
  {
    id: "slide-5",
    className: "number-slide6",
    alt: "Featured store promotion banner 5",
    src: optimizeBannerSrc(
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797249053/1759938778050_30745_yqxz1j.jpg"
    ),
  },
  {
    id: "slide-6",
    className: "number-slide3-dup",
    alt: "Featured store promotion banner 6",
    src: optimizeBannerSrc(
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797250306/1759938751802_30744_au7kkd.jpg"
    ),
  },
];

export default function FirstSlider() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => window.clearTimeout(timer);
  }, []);

  const [sliderRef, instance] = useKeenSlider({
    loop: true,
    mode: "free-snap",
    renderMode: "precision",
    slides: {
      perView: 1,
      spacing: 10,
    },
    created() {
      setLoading(false);
    },
  });

  useEffect(() => {
    if (loading || !instance.current) return;

    const interval = window.setInterval(() => {
      instance.current?.next();
    }, 2500);

    return () => window.clearInterval(interval);
  }, [loading, instance]);


  
  return (
    <div className="z-0 mt-2 cursor-pointer rounded-xl p-2 xl:mt-0">
      {loading ? (
        <BannerSkeleton />
      ) : (
        <div
          ref={sliderRef}
          className="keen-slider z-0 w-full overflow-hidden rounded-md xl:h-100"
        >
          {SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className={`keen-slider__slide ${slide.className} rounded-md`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading={idx === 0 ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : "auto"}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}