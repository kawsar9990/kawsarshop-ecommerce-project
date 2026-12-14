"use client";

import Link from "next/link";
import Image from "next/image";
import { useMainProduct } from "../../../context/ProductRender";

function cld(url, width = 1200) {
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

const BANNERS = {

  leftTop: {
    id: 1,
    category: "Groceries",
    alt: "Fresh Meat Banner - Groceries",
    imgUrl:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1770613658/67a891936a43407281a487e6_Fresh_meat_D_1552_n3cksg.jpg",
  },

  leftBottom: {
    id: 2,
    category: "Groceries",
    alt: "Fresh Fish Banner - Groceries",
    imgUrl:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1770613658/67a890e26a43407281a3d146_Fresh_fish_D_1552_cbx9xi.jpg",
  },

  rightBig: {
    id: 3,
    category: "Groceries",
    alt: "Big Grocery Promotional Banner",
    imgUrl:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1770613658/67b1770db43a072aa2c0a6b7_big_Banner_1__1552_crlj1d.jpg",
  },
};

export default function Banner3() {
  const { setCategory } = useMainProduct();

  return (
    <section className="bg-[#FFF2F8] pt-10">
      <div className="grid grid-cols-1 gap-4 p-10 xl:p-5 lg:grid-cols-3">
       
        <div className="grid grid-rows-2 gap-4 lg:col-span-1">
        
          <Link
            href="/products"
            onClick={() => setCategory(BANNERS.leftTop.category)}
            className="relative h-[150px] overflow-hidden rounded-lg"
          >
            <Image
              src={cld(BANNERS.leftTop.imgUrl, 700)}
              alt={BANNERS.leftTop.alt}
              fill
              sizes="(max-width:1024px) 100vw, 33vw"
              className="rounded-lg object-cover"
            />
          </Link>

    
          <Link
            href="/products"
            onClick={() => setCategory(BANNERS.leftBottom.category)}
            className="relative h-[150px] overflow-hidden rounded-lg"
          >
            <Image
              src={cld(BANNERS.leftBottom.imgUrl, 700)}
              alt={BANNERS.leftBottom.alt}
              fill
              sizes="(max-width:1024px) 100vw, 33vw"
              className="rounded-lg object-cover"
            />
          </Link>
        </div>

     
        <Link
          href="/products"
          onClick={() => setCategory(BANNERS.rightBig.category)}
          className="relative h-[150px] overflow-hidden rounded-lg xl:h-[320px] lg:col-span-2"
        >
          <Image
            src={cld(BANNERS.rightBig.imgUrl, 1300)}
            alt={BANNERS.rightBig.alt}
            fill
            sizes="(max-width:1024px) 100vw, 66vw"
            className="rounded-lg object-cover"
          />
        </Link>
      </div>
    </section>
  );
}