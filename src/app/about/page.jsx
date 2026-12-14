"use client";

function cld(url, width = 600, squareFace = false) {
  if (!url) return "";
  if (
    url.includes("res.cloudinary.com") &&
    url.includes("/image/upload/") &&
    !url.includes("f_auto")
  ) {
    const transform = squareFace
      ? `f_auto,q_auto:good,c_fill,g_face,w_${width},h_${width}`
      : `f_auto,q_auto:good,c_limit,w_${width}`;
    return url.replace("/image/upload/", `/image/upload/${transform}/`);
  }
  return url;
}


const ABOUT_IMAGE_URL =
  "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251853/WhatsApp_Image_2025-01-16_at_5.34.28_PM_2_qgl3q3.jpg"; 


const TEAM_MEMBERS = [
  {
    id: 1, 
    name: "Kawsar Ahmed",
    role: "CEO & Founder",
    imgUrl:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251855/WhatsApp_Image_2025-03-02_at_3.38.51_PM_xnakmu.jpg",
  },
  {
    id: 2, 
    name: "Kawsar Ahmed",
    role: "CTO",
    imgUrl:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251848/kkks_v5d17r.jpg", 
  },
  {
    id: 3, 
    name: "Kawsar Ahmed",
    role: "Marketing Head",
    imgUrl:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251850/WhatsApp_Image_2025-01-16_at_5.34.28_PM_1_xo0ur5.jpg", 
  },
  {
    id: 4, 
    name: "Kawsar Ahmed",
    role: "Operations Manager",
    imgUrl:
      "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251853/WhatsApp_Image_2025-01-16_at_5.34.28_PM_2_qgl3q3.jpg", 
  },
];

export default function AboutPage() {
  return (
    <div className="pt-0 xl:pt-0">
      <div className="bg-[#FFF2F8] text-gray-900">
        <div className="w-full pt-40 xl:pt-20">
          <div className="flex items-center justify-center">
            <h1 className="text-5xl font-semibold text-[#114]">About Us</h1>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-10 md:grid-cols-2">
            <img
              src={cld(ABOUT_IMAGE_URL, 600, false)}
              alt="KawsarShop Team"
              decoding="async"
              className="w-full rounded-2xl object-cover shadow-lg md:w-80"
            />
            <div>
              <h2 className="mb-4 text-3xl font-extrabold">Who We Are</h2>
              <p className="mb-4 leading-relaxed text-gray-600 capitalize">
                KawsarShop is an innovative and customer-focused e-commerce
                platform dedicated to delivering a seamless, reliable, and
                enjoyable online shopping experience. Our mission is to provide
                high-quality products, modern technology, and excellent customer
                service under one digital roof. We aim to bridge the gap between
                quality products and customer trust through a secure and
                user-friendly online marketplace. At KawsarShop, we offer a wide
                range of carefully selected products across multiple categories,
                including fashion, lifestyle, daily essentials, and trending
                items. Each product listed on our platform goes through a
                quality-check process to ensure durability, value, and customer
                satisfaction. We continuously update our catalog to align with
                modern trends and evolving customer needs.
              </p>
              <p className="leading-relaxed text-gray-600">
                From humble beginnings, KawsarShop has grown into a trusted
                marketplace connecting thousands of customers with top brands
                worldwide.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#FFF2F8] py-20">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <h2 className="mb-10 text-3xl font-extrabold">
              Meet the KawsarShop Team
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.id}
                  className="rounded-2xl bg-white p-5 shadow"
                >
                  <img
                    src={cld(member.imgUrl, 260, true)}
                    alt={`${member.name} - ${member.role}`}
                    loading="lazy"
                    decoding="async"
                    className="mx-auto mb-4 h-32 w-32 rounded-full border-4 border-amber-400 object-cover"
                  />
                  <h4 className="text-lg font-bold">{member.name}</h4>
                  <p className="text-sm text-gray-600">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}