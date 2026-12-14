"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faComment,
  faMagnifyingGlass,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { useLoader } from "../../../../context/ItemLoaderContext";
import BlogReply from "./replybox";

function cld(url, width = 900) {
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

const EXTRA_BANNERS = {
  monitor: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797250916/walton-monitor-982x500_fvtdse.webp",
  locker: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797250911/deli_locker-982x500_rr3v8c.webp",
  bundle: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797250912/new-bundle-offer-banner-982x500_tfvzta.webp",
};

const LINK_BUTTONS = ["Jewellery", "Wellness", "Leptops", "Cloths", "Others"];

const BLOG_POSTS = [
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
  {
    id: 5,
    imgUrl: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251123/post-4_c1ca1i.jpg",
    name: "Bangladesh Dress",
    date: "10 Mar, 2022",
    category: "Dress",
    text: "Bangladesh is well-known around the world for its clothing and textile industry. The country produces a wide variety of garments, including shirts, jeans, T-shirts, jackets, and traditional outfits like sarees and panjabis. Bangladeshi clothes are famous for their fine craftsmanship, quality fabrics, and affordable prices.",
  },
  {
    id: 6,
    imgUrl: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251116/banner-1_1_c2og4x.jpg",
    name: "Smarts Watch",
    date: "18 Mar, 2022",
    category: "Watches",
    text: "Watches are not just timekeeping devices—they are symbols of style, personality, and precision. In Bangladesh, watches have become a popular fashion accessory among both men and women. From classic analog designs to modern smartwatches, the market offers a wide range of choices.",
  },
  {
    id: 7,
    imgUrl: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251118/post-2_k6vuo8.jpg",
    name: "Indian Glass",
    date: "15 Mar, 2022",
    category: "Glass",
    text: "Sunglasses are a stylish and practical accessory that protect the eyes from harmful UV rays and bright sunlight. In Bangladesh, sunglasses are popular among people of all ages, especially during the summer season.",
  },
  {
    id: 8,
    imgUrl: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251120/post-3_tdc2xh.jpg",
    name: "African Dress",
    date: "14 Mar, 2022",
    category: "Dress",
    text: "Upgrade your wardrobe effortlessly with stylish and comfortable clothing from KawsarShop.Look great, feel confident, and enjoy quality fashion with KawsarShop.",
  },
  {
    id: 9,
    imgUrl: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797251125/slide-1_2_g9zgwr.jpg",
    name: "Indian Showe",
    date: "23 Mar, 2022",
    category: "Showe",
    text: "Upgrade your wardrobe effortlessly with stylish and comfortable clothing from KawsarShop.Look great, feel confident, and enjoy quality fashion with KawsarShop.",
  },
];

export default function BlogRoute() {
  const { showLoader, hideLoader } = useLoader();
  const { id } = useParams();
  const [searchItem, setSearchItem] = useState("");

  const currentPost =
    BLOG_POSTS.find((post) => post.id === Number(id)) || BLOG_POSTS[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (!id || !BLOG_POSTS.some((post) => post.id === Number(id))) {
    return <p className="p-10 text-red-500">Blog not found!</p>;
  }

  const handleLinkClick = () => {
    showLoader();
    window.setTimeout(() => {
      hideLoader();
    }, 300);
  };

  return (
    <div className="bg-white">
      <div className="pt-10 pb-10 xl:pt-5">
        <div className="grid grid-cols-1 gap-5 p-2 xl:grid-cols-[2fr_1fr] xl:gap-1">
          <div className="pt-20 xl:pt-2" id="top">
            <div className="p-3">
              <div className="flex flex-col gap-3">
                <p>
                  <span className="inline-block w-20 cursor-pointer rounded-lg bg-orange-500 p-2 text-center font-bold text-white">
                    {currentPost.category}
                  </span>
                </p>
                <p className="font-bold capitalize hover:text-red-400 md:text-2xl">
                  {currentPost.name}
                </p>
                <div className="flex justify-between">
                  <div className="flex gap-2 text-gray-500 hover:text-red-600">
                    <span className="flex items-center">
                      <FontAwesomeIcon icon={faUser} />
                    </span>
                    <span>By Admin</span>
                  </div>
                  <div className="flex gap-2 text-gray-500 hover:text-red-600">
                    <span className="flex items-center">
                      <FontAwesomeIcon icon={faCalendarDays} />
                    </span>
                    <span>{currentPost.date}</span>
                  </div>
                  <div className="flex gap-2 text-gray-500 hover:text-red-600">
                    <span className="flex items-center">
                      <FontAwesomeIcon icon={faComment} />
                    </span>
                    <span>0</span>
                  </div>
                </div>
              </div>

              <div className="mt-10 mb-10 w-full cursor-pointer">
                <img
                  src={cld(currentPost.imgUrl, 1000)}
                  alt={currentPost.name}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full rounded-md object-cover"
                />
              </div>

              <div className="flex flex-col gap-10 capitalize">
                <p className="font-semibold text-gray-500">
                  {currentPost.text}
                </p>
                <p className="text-gray-600">
                  Kawsar is a skilled programmer who has made a name for himself
                  in the world of technology through his dedication and
                  innovative work. From a young age, he was fascinated by
                  computers and software, spending countless hours exploring how
                  programs work and experimenting with basic coding. During his
                  school years, he began learning programming languages such as
                  C, C++, Java, and Python, developing a strong foundation in
                  logic and problem-solving. He enhanced his skills through
                  online tutorials, coding challenges, and personal projects,
                  which helped him gain practical experience early on. Later, he
                  pursued a degree in Computer Science at university, where he
                  deepened his knowledge in software development, algorithms,
                  data structures, and web development.
                </p>
                <p className="text-gray-600">
                  Kawsar has never limited himself to theoretical understanding; he
                  constantly applies his programming skills to solve real-world
                  problems. He actively participated in university projects and
                  hackathons, creating innovative applications and software that
                  simplify everyday tasks and improve efficiency for users.
                  Kawsar’s work is driven by the goal of using technology to make
                  life easier and more secure for people. He has contributed to a
                  variety of programming projects, including database management
                  systems, mobile applications, and web applications. His
                  software is often customized to meet user needs, focusing on
                  usability and efficiency.
                </p>

                <p className="rounded border border-red-500 bg-amber-50 p-7 font-black uppercase shadow">
                  “ the was popularised in the 160 with the release circum
                  stances any occur in which toil and pain can procure him some
                  great pleasur To take atrivial example ”
                </p>

                <div className="flex flex-col gap-5">
                  <p className="text-[20px] font-bold">
                    Discover great stuff &amp; services
                  </p>
                  <p className="text-gray-600">
                    Overall, Kawsar is a passionate programmer whose curiosity,
                    creativity, and commitment to learning set him apart. He
                    demonstrates how technical expertise, combined with
                    problem-solving skills and a willingness to help others, can
                    make a significant impact in the technology world. Whether
                    developing software, exploring cutting-edge technology, or
                    teaching others, Kawsar continues to push boundaries and
                    contribute meaningfully to the programming community,
                    establishing himself as a respected and inspiring figure in
                    the field.
                  </p>
                </div>

                <div className="p-5">
                  <ul className="grid list-disc grid-cols-1 md:grid-cols-2 md:justify-center">
                    <li className="font-serif font-semibold">
                      Etiam porta sem malesuada euismod.
                    </li>
                    <li className="font-serif font-semibold">
                      Porta sem area Product.
                    </li>
                    <li className="font-serif font-semibold">
                      Service tiam porta sem malesuada
                    </li>
                    <li className="font-serif font-semibold">
                      Etiam porta sem malesuada euismod.
                    </li>
                    <li className="font-serif font-semibold">
                      Porta sem area Product.
                    </li>
                    <li className="font-serif font-semibold">
                      Service tiam porta sem malesuada
                    </li>
                  </ul>
                </div>

                <div className="mt-5 grid grid-cols-1 items-center justify-center gap-10 p-5 md:grid-cols-2 lg:grid-cols-3">
                  <img
                    src={cld(EXTRA_BANNERS.monitor, 600)}
                    alt="Walton monitor banner"
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-md object-cover"
                  />
                  <img
                    src={cld(EXTRA_BANNERS.locker, 600)}
                    alt="Delivery locker banner"
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-md object-cover"
                  />
                  <img
                    src={cld(EXTRA_BANNERS.bundle, 600)}
                    alt="Bundle offer banner"
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-md object-cover"
                  />
                </div>

                <div className="flex flex-col gap-10">
                  <p className="text-gray-500">
                    Kawsar is an enthusiastic entrepreneur and a passionate food
                    lover who decided to combine his love for good food with his
                    business acumen by opening his own Shop. From a young age,
                    Kawsar was fascinated by different cuisines and culinary
                    traditions, often experimenting with recipes at home and
                    sharing them with family and friends. His interest in food
                    grew alongside his curiosity about business management and
                    hospitality, which eventually led him to pursue a restaurant
                    of his own. He carefully planned every aspect of his venture,
                    from selecting the location to designing the menu, ensuring
                    that each element reflected his commitment to quality and
                    customer satisfaction.
                  </p>
                  <p className="text-gray-500">
                    Kawsar paid special attention to the concept of his
                    restaurant, aiming to create a space where people could not
                    only enjoy meals but also feel comfortable and relaxed. The
                    interior was designed with a mix of modern and traditional
                    elements, creating an inviting environment that encourages
                    diners to linger and savor their meals. He worked closely with
                    chefs to develop a menu that balances innovation with
                    familiarity, offering dishes that cater to diverse tastes
                    while maintaining high standards of freshness and quality.
                    From appetizers to desserts, every dish is crafted with care,
                    using locally sourced ingredients whenever possible.
                  </p>
                  <p className="text-gray-500">
                    Kawsar is also forward-thinking when it comes to technology
                    and marketing. He uses social media and online platforms to
                    engage with customers, share updates, and promote special
                    events. His approach ensures that his restaurant stays
                    connected with the community and remains competitive in an
                    increasingly digital world. Ultimately, Kawsar’s restaurant is
                    more than just a place to eat; it represents his passion for
                    food, dedication to excellence, and commitment to providing
                    memorable experiences for every guest. Through hard work,
                    creativity, and a focus on quality, Kawsar has created a
                    restaurant that reflects his values and leaves a lasting
                    impression on everyone who visits.
                  </p>
                </div>

                <div>
                  <BlogReply />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-md p-10 shadow-2xl xl:mt-20 xl:h-450">
            <div>
              <div className="flex w-full flex-col gap-3 pb-5">
                <label
                  htmlFor="sear"
                  className="cursor-pointer font-bold text-gray-900"
                >
                  Search
                </label>

                <div className="flex w-full">
                  <div className="flex w-full items-center justify-between rounded-md bg-[#dddddd] pr-2 pl-3 shadow">
                    <input
                      type="text"
                      id="sear"
                      value={searchItem}
                      onChange={(e) => setSearchItem(e.target.value)}
                      placeholder="Search Here...."
                      autoComplete="off"
                      className="flex bg-transparent py-2 placeholder-gray-600 outline-none focus:ring-0"
                    />
                    <button
                      type="button"
                      className="cursor-pointer rounded-md bg-red-600 p-2 px-4 text-center font-bold text-white"
                    >
                      <FontAwesomeIcon icon={faMagnifyingGlass} />
                    </button>
                  </div>
                </div>
              </div>
              <hr className="text-gray-400" />

              <div className="pt-10">
                <p className="text-2xl font-bold">Latest Posts</p>
                <div className="pb-10">
                  {BLOG_POSTS.slice(0, 4).map((post) => (
                    <div className="pt-5" key={post.id}>
                      <Link
                        href={`/home/Blog/${post.id}`}
                        onClick={handleLinkClick}
                      >
                        <div className="flex items-center justify-start gap-3">
                          <div>
                            <img
                              src={cld(post.imgUrl, 200)}
                              alt={post.name}
                              loading="lazy"
                              decoding="async"
                              className="h-20 w-30 rounded-md object-cover"
                            />
                          </div>

                          <div>
                            <div className="flex gap-2 text-[10px] text-gray-500 hover:text-red-600">
                              <FontAwesomeIcon icon={faCalendarDays} />
                              <span>{post.date}</span>
                            </div>
                            <div className="text-[10px] text-gray-500">
                              {post.name}
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>

                <hr className="text-gray-400" />

                <p className="pt-10 text-2xl font-bold">Popular Posts</p>

                <div className="pb-10">
                  {BLOG_POSTS.slice(4, 9).map((post) => (
                    <div className="pt-5" key={post.id}>
                      <Link
                        href={`/home/Blog/${post.id}`}
                        onClick={handleLinkClick}
                      >
                        <div className="flex items-center justify-start gap-3">
                          <div>
                            <img
                              src={cld(post.imgUrl, 200)}
                              alt={post.name}
                              loading="lazy"
                              decoding="async"
                              className="h-20 w-30 rounded-md object-cover"
                            />
                          </div>

                          <div>
                            <div className="flex gap-2 text-[10px] text-gray-500 hover:text-red-600">
                              <FontAwesomeIcon icon={faCalendarDays} />
                              <span>{post.date}</span>
                            </div>
                            <div className="text-[10px] text-gray-500">
                              {post.name}
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              <hr className="text-gray-400" />

              <div className="flex flex-col gap-2 pt-10 pb-10">
                <p className="text-2xl font-bold">Category</p>
                <Link href="/products" onClick={handleLinkClick}>
                  Electronic-Cloths (9)
                </Link>
              </div>

              <hr className="text-gray-400" />

              <div className="pt-10">
                <p className="text-2xl font-bold">Tags</p>
                <div className="mt-5 grid w-full grid-cols-2 items-center gap-2 xl:grid-cols-3">
                  {LINK_BUTTONS.map((tag) => (
                    <Link
                      key={tag}
                      href="/products"
                      onClick={handleLinkClick}
                      className="w-full rounded-md bg-white p-2 text-center shadow"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}