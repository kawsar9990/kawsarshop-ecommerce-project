"use client";

import { useEffect, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

function cld(url, width = 200) {
  if (!url) return "";
  if (
    url.includes("res.cloudinary.com") &&
    url.includes("/image/upload/") &&
    !url.includes("f_auto")
  ) {
    return url.replace(
      "/image/upload/",
      `/image/upload/f_auto,q_auto:good,c_fill,g_face,w_${width},h_${width}/`
    );
  }
  return url;
}

const REVIEWS = [
  {
    id: 1, 
    name: "Elon Musk",
    designation: "CEO, Tesla",
    imgUrl: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251571/download_czozxx.jpg", 
    text: "KawsarShop delivers innovation with every purchase. My new laptop arrived fast and performs flawlessly — truly impressive service!",
  },
  {
    id: 2,
    name: "Mark Zuckerberg",
    designation: "CEO, Meta",
    imgUrl: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251573/Mark_Zuckerberg_xpt0zm.jpg", 
    text: "The KawsarShop experience was seamless from browsing to checkout. Delivery was quick, and the packaging was excellent.",
  },
  {
    id: 3,
    name: "Steve Jobs",
    designation: "Founder, Apple",
    imgUrl: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251575/Steve_Jobs_showing_the_first_iphone_f0svkb.jpg",
    text: "KawsarShop stands out for its premium quality and attention to detail. Every product feels carefully curated.",
  },
  {
    id: 4, 
    name: "Bill Gates",
    designation: "Founder, Microsoft",
    imgUrl: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251569/download_1_sch0ki.jpg", 
    text: "I’m impressed by KawsarShop’s customer service and wide range of authentic products. A reliable destination for online shopping.",
  },
];

const FAQ_ITEMS = [
  {
    q: "How can I order products online",
    a: "Shopping at KawsarShop is easy! Just add your favorite items to the cart and complete your purchase through our secure checkout system.",
  },
  {
    q: "Where can I track my order",
    a: "You can track your order anytime from your KawsarShop account dashboard. Simply go to 'My Orders' to view real-time delivery updates.",
  },
  {
    q: "Can I return a product",
    a: "Yes! KawsarShop offers a 30-day return policy on eligible products. If you’re not fully satisfied, you can easily request a return or exchange.",
  },
  {
    q: "Are all products genuine",
    a: "Absolutely! Every product on KawsarShop comes directly from verified and trusted manufacturers — authenticity is guaranteed.",
  },
  {
    q: "Do you offer discounts",
    a: "Yes, we love rewarding our customers! Subscribe to the KawsarShop newsletter or follow us on social media to get the latest deals and exclusive offers.",
  },
  {
    q: "How can I contact support",
    a: "Our customer support team is always here to help. Visit the KawsarShop Contact page or start a live chat for quick assistance.",
  },
];

export default function FaqPage() {
  const [paused, setPaused] = useState(false);

  const [sliderRef, instanceRef] = useKeenSlider({
    loop: true,
    mode: "free-snap",
    slides: {
      perView: 1,
      spacing: 10,
    },
    breakpoints: {
      "(min-width: 640px)": {
        slides: {
          perView: 1,
          spacing: 10,
        },
      },
      "(min-width: 768px)": {
        slides: {
          perView: 2,
          spacing: 15,
        },
      },
      "(min-width: 1280px)": {
        slides: {
          perView: 3,
          spacing: 20,
        },
      },
    },
  });

  useEffect(() => {
    if (paused) return;

    const interval = window.setInterval(() => {
      instanceRef.current?.next();
    }, 3000);

    return () => window.clearInterval(interval);
  }, [paused, instanceRef]);

  return (
    <div className="bg-[#FFF2F8] text-[#113]">
      <div className="w-full pt-40 xl:pt-20">
        <div className="flex items-center justify-center">
          <h1 className="text-5xl font-semibold text-[#114]">FAQ</h1>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-6 text-center text-3xl font-black md:text-5xl">
          Frequently Asked Questions
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          {FAQ_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-white p-6 text-black shadow transition hover:shadow-lg"
            >
              <h3 className="mb-2 text-xl font-bold text-[#155]">{item.q}</h3>
              <p className="text-black">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="px-6 py-16 text-black"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <h2 className="mb-10 text-center text-3xl font-black md:text-5xl">
          Customer Reviews
        </h2>

        <div ref={sliderRef} className="keen-slider">
          {REVIEWS.map((r) => (
            <div key={r.id} className="keen-slider__slide p-4">
              <div className="flex h-full min-h-80 cursor-grab flex-col items-center rounded-xl bg-white p-6 shadow-lg active:cursor-grabbing">
                <img
                  src={cld(r.imgUrl, 200)}
                  alt={`${r.name} (Review #${r.id})`}
                  loading="lazy"
                  decoding="async"
                  className="mb-4 h-24 w-24 rounded-full object-cover"
                />
                <h3 className="text-xl font-bold">{r.name}</h3>
                <p className="mb-4 text-sm text-gray-600">{r.designation}</p>
                <p className="text-center text-black">{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}