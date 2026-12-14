"use client";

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

const BANNERS = [
  {
    id: 1, 
    imgUrl:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1766381971/10_uzgpfe.jpg",
    alt: "KawsarShop Promotional Banner 1",
  },
  {
    id: 2,
    imgUrl:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1766382492/11_aspruo.jpg",
    alt: "KawsarShop Promotional Banner 2",
  },
];

export default function Banner2() {
  return (
    <div className="bg-[#FFF2F8] pt-10 pb-10">
      <div className="flex flex-col items-center justify-center gap-5 p-3 md:flex-row">
        {BANNERS.map((banner) => (
          <div
            key={banner.id}
            className="group relative cursor-pointer overflow-hidden rounded-md shadow-lg"
          >
            <img
              src={cld(banner.imgUrl, 800)}
              alt={banner.alt}
              loading="lazy"
              decoding="async"
              className="w-full rounded-md object-cover shadow-md"
            />
            <div className="pointer-events-none absolute inset-0 bg-gray-900 opacity-0 transition-opacity duration-300 group-hover:opacity-50" />
          </div>
        ))}
      </div>
    </div>
  );
}