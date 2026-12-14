"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays, faUser } from "@fortawesome/free-solid-svg-icons";
import { useLoader } from "../../../context/ItemLoaderContext";

function cld(url, width = 800) {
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

const BLOG_ITEMS = [
  {
    id: 1,
    imgUrl: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797250655/slide-1_wlosiv.jpg",
    name: "DSLR Camera",
    date: "10 Dec, 2021",
    category: "Camera",
    text: "Capture every special moment with KawsarShop Cameras! Whether you’re a professional photographer or just love taking pictures, KawsarShop offers high-quality cameras that bring your vision to life.",
  },
  {
    id: 2,
    imgUrl: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797250654/banner-1_qejccg.jpg",
    name: "American Dress",
    date: "20 Dec, 2022",
    category: "Dress",
    text: "Upgrade your wardrobe with stylish, comfortable, and high-quality clothing from KawsarShop! Whether you’re looking for casual wear, office outfits, or trendy fashion pieces, KawsarShop has everything to elevate your style.",
  },
  {
    id: 3,
    imgUrl: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797250654/1742439558879_4-4_catgpa.jpg",
    name: "Macbook Leptop",
    date: "18 Nov, 2025",
    category: "PC",
    text: "Capture life’s moments perfectly with KawsarShop Cameras — high-quality, reliable, and designed for every photographer.Every shot matters. Make it extraordinary with cameras from KawsarShop.",
  },
  {
    id: 4,
    imgUrl: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797250654/1760239113701_NewProject_4_orqsmp.jpg",
    name: "Indian Dress",
    date: "20 Mar, 2022",
    category: "Dress",
    text: "Upgrade your wardrobe effortlessly with stylish and comfortable clothing from KawsarShop.Look great, feel confident, and enjoy quality fashion with KawsarShop.",
  },
];

export default function Blog() {
  const { showLoader, hideLoader } = useLoader();

  const handleNavigate = () => {
    showLoader();
    window.setTimeout(() => {
      hideLoader();
    }, 300);
  };

  return (
    <div className="bg-[#FFF2F8] pt-20">
      <div className="p-5">
        <div className="p-3">
          <h1 className="text-2xl font-semibold">From The Blog</h1>
        </div>

        <div className="p-3">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {BLOG_ITEMS.map((post, idx) => (
              <div
                key={post.id}
                className="group w-full overflow-hidden rounded-md bg-white shadow-lg"
              >
                <Link href={`/home/Blog/${post.id}`} onClick={handleNavigate}>
                  <div className="relative overflow-hidden">
                    <img
                      src={cld(post.imgUrl, 800)}
                      alt={post.name}
                      loading={idx < 2 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-50 w-full rounded-md object-cover transition-all duration-500 group-hover:scale-110 lg:h-70"
                    />
                    <span className="absolute bottom-0 w-20 bg-orange-500 p-2 text-center font-bold text-white">
                      {post.category}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 p-5">
                    <p className="font-bold capitalize hover:text-red-400 md:text-2xl">
                      {post.name}
                    </p>
                    <div className="flex justify-between">
                      <div className="flex gap-2 text-gray-500 hover:text-red-600">
                        <FontAwesomeIcon icon={faCalendarDays} />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex gap-2 text-gray-500 hover:text-red-600">
                        <FontAwesomeIcon icon={faUser} />
                        <span>By Admin</span>
                      </div>
                    </div>

                    <p className="w-full font-semibold text-gray-500">
                      {post.text}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}