"use client";

import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import Link from "next/link";
import { useState } from "react";
import notify from "@/src/utils/toast";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCreditCard,
  faTruckFast,
  faGift,
  faHeadphones,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faFacebookMessenger,
  faWhatsapp,
  faTelegram,
  faInstagram,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";
import { useAuth } from "../../context/AuthContext";
import { useLoader } from "@/src/context/ItemLoaderContext";
import LoginPopup from "@/src/features/auth/Login";
import { updateProfileNewsletter } from "@/src/services/apiService";
import { useRouter } from "next/navigation";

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

const KAWSARSHOP_LOGO_URL =
  "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797257011/kawsarshop-logo_nq9cvw.png";

const PAYMENT_ICONS = [
  {
    id: 1,
    src: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797252189/66_va35og.png",
    alt: "Payment method 1",
  },
  {
    id: 2,
    src: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797252189/img5_x2swmj.png",
    alt: "Payment method 2",
  },
  {
    id: 3,
    src: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797252190/master_card_ufgsps.png",
    alt: "MasterCard",
  },
  {
    id: 4,
    src: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797252190/visa_cl6gau.png",
    alt: "Visa",
  },
  {
    id: 5,
    src: "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797252190/paypal_btl3qt.png",
    alt: "PayPal",
  },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61576560495361",
    icon: faFacebookF,
  },
  {
    name: "Messenger",
    href: "https://m.me/profile.php?id=61576560495361",
    icon: faFacebookMessenger,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/8801602084187",
    icon: faWhatsapp,
  },
  {
    name: "Telegram",
    href: "https://t.me/8801602084187",
    icon: faTelegram,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/tmr_kawsar",
    icon: faInstagram,
  },
  {
    name: "GitHub",
    href: "https://github.com/kawsar9990",
    icon: faGithub,
  },
];

const ACCOUNT_LINKS = [
  { label: "Shop", href: "/products", protected: false },
  { label: "Cart", href: "/cart", protected: false },
  { label: "Wishlist", href: "/wishlist", protected: false },
  { label: "Checkout", href: "/checkout", protected: false },
  { label: "Return", href: "/profile/order-return", protected: true },
  { label: "Order Tracking", href: "/ordertracking", protected: false },
];

const CUSTOMER_CARE_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Contact us", href: "/contact" },
  { label: "Faq", href: "/faq" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Condition", href: "/termspage" },
  { label: "Help Center", href: "/helpcenter" },
];

export default function Footer() {
  const { user, setUser } = useAuth();
  const router = useRouter();
  const [emailInput, setEmailInput] = useState("");
  const [isAgreed, setIsAgreed] = useState(false);
  const { showLoader, hideLoader } = useLoader();
  const [openLogin, setOpenLogin] = useState(false);

  const handleProtectedLink = (e, path) => {
    e.preventDefault();
    if (!user) {
      setOpenLogin(true);
    } else {
      router.push(path);
    }
  };

  const handleSubscribe = async () => {
    if (!user) {
      setOpenLogin(true);
      return;
    }
    if (!isAgreed) {
      notify.warning("You must agree to the promotional emails.");
      return;
    }

    if (emailInput.trim().toLowerCase() !== user.email.toLowerCase()) {
      notify.error(`Please use your registered email: ${user.email}`);
      return;
    }

    try {
      showLoader();

      const response = await updateProfileNewsletter(user._id || user.id, true);

      if (response) {
        const updatedUser = { ...user, newsletter: true };
        setUser(updatedUser);
        localStorage.setItem("kawsarshop_auth", JSON.stringify(updatedUser));
        notify.success("Thank you! You've subscribed to our newsletter.");
        setEmailInput("");
        setIsAgreed(false);
      }
    } catch {
      notify.error("Something went wrong. Please try again later.");
    } finally {
      hideLoader();
    }
  };

  const [sliderRef] = useKeenSlider({
    slides: { perView: 5, spacing: 24 },
    breakpoints: {
      "(max-width: 1280px)": { slides: { perView: 5, spacing: 20 } },
      "(max-width: 1024px)": { slides: { perView: 4, spacing: 16 } },
      "(max-width: 768px)": { slides: { perView: 3, spacing: 14 } },
      "(max-width: 640px)": { slides: { perView: 2, spacing: 12 } },
      "(max-width: 480px)": { slides: { perView: 1.5, spacing: 10 } },
    },
  });

  return (
    <footer className="border-t border-gray-200 bg-[#FAFAFA] text-gray-700">
      <LoginPopup open={openLogin} setOpen={setOpenLogin} />

      <div className="mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-6 lg:px-8 xl:pb-8">
        {/* Highlights / Trust Strip */}
        <div className="pb-7">
          <div ref={sliderRef} className="keen-slider flex items-center">
            <div className="keen-slider__slide group">
              <div className="flex flex-col items-start gap-1.5 rounded-xl p-1 transition">
                <FontAwesomeIcon
                  icon={faTruckFast}
                  className="text-[26px] text-gray-700 transition-colors group-hover:text-red-600"
                />
                <p className="text-sm font-semibold text-gray-800">
                  Free Shipping
                </p>
                <p className="select-none text-xs text-gray-500">
                  For all Orders Over $100
                </p>
              </div>
            </div>

            <div className="keen-slider__slide group">
              <div className="flex flex-col items-start gap-1.5 rounded-xl p-1 transition">
                <span className="text-gray-700 transition-colors group-hover:text-red-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-7"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M20.239 3.749a.75.75 0 0 0-.75.75V15H5.549l2.47-2.47a.75.75 0 0 0-1.06-1.06l-3.75 3.75a.75.75 0 0 0 0 1.06l3.75 3.75a.75.75 0 1 0 1.06-1.06L5.55 16.5h14.69a.75.75 0 0 0 .75-.75V4.5a.75.75 0 0 0-.75-.751Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                <p className="text-sm font-semibold text-gray-800">
                  30 Days Returns
                </p>
                <p className="select-none text-xs text-gray-500">
                  For an Exchange Product
                </p>
              </div>
            </div>

            <div className="keen-slider__slide group">
              <div className="flex flex-col items-start gap-1.5 rounded-xl p-1 transition">
                <FontAwesomeIcon
                  icon={faCreditCard}
                  className="text-[26px] text-gray-700 transition-colors group-hover:text-red-600"
                />
                <p className="text-sm font-semibold text-gray-800">
                  Secured Payment
                </p>
                <p className="select-none text-xs text-gray-500">
                  Payment Cards Accepted
                </p>
              </div>
            </div>

            <div className="keen-slider__slide group">
              <div className="flex flex-col items-start gap-1.5 rounded-xl p-1 transition">
                <FontAwesomeIcon
                  icon={faGift}
                  className="text-[26px] text-gray-700 transition-colors group-hover:text-red-600"
                />
                <p className="text-sm font-semibold text-gray-800">
                  Special Gifts
                </p>
                <p className="select-none text-xs text-gray-500">
                  Our First Product Order
                </p>
              </div>
            </div>

            <div className="keen-slider__slide group">
              <div className="flex flex-col items-start gap-1.5 rounded-xl p-1 transition">
                <FontAwesomeIcon
                  icon={faHeadphones}
                  className="text-[26px] text-gray-700 transition-colors group-hover:text-red-600"
                />
                <p className="text-sm font-semibold text-gray-800">
                  Support 24/7
                </p>
                <p className="select-none text-xs text-gray-500">
                  Contact us Anytime
                </p>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-gray-200" />

        {/* Main Footer Columns */}
        <div className="py-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand Logo + Contact us */}
            <div className="space-y-3 lg:col-span-4">
              <Link href="/" className="inline-block">
                <img
                  src={cld(KAWSARSHOP_LOGO_URL, 240)}
                  alt="KawsarShop - Shop Smart. Live Better."
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-auto object-contain sm:h-14"
                />
              </Link>

              <h2 className="pt-1 text-base font-semibold text-gray-900">
                Contact us
              </h2>

              <div className="space-y-1 text-sm text-gray-600">
                <p className="font-medium text-gray-800">
                  KawsarShop - Mega Super Magic Store
                </p>
                <p>Tangail, Dhaka, Bangladesh</p>
              </div>

              <div className="space-y-1.5 pt-1">
                <a
                  href="mailto:kawsar158464@gmail.com"
                  className="block w-fit text-sm text-gray-600 transition-colors hover:text-red-600"
                >
                  kawsar158464@gmail.com
                </a>
                <a
                  href="tel:+8801611236444"
                  className="block w-fit text-base font-semibold text-red-600 transition-colors hover:text-red-700"
                >
                  (+880) 1611236444
                </a>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:col-span-4">
              <div className="flex flex-col gap-2">
                <h2 className="mb-1 text-base font-semibold text-gray-900">
                  Account
                </h2>

                {ACCOUNT_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={
                      item.protected
                        ? (e) => handleProtectedLink(e, item.href)
                        : undefined
                    }
                    className="w-fit text-sm text-gray-600 transition-colors hover:translate-x-0.5 hover:text-red-600"
                  >
                    {item.label}
                  </Link>
                ))}

                {user ? (
                  <Link
                    href="/profile"
                    className="w-fit text-sm text-gray-600 transition-colors hover:translate-x-0.5 hover:text-red-600"
                  >
                    Profile
                  </Link>
                ) : (
                  <Link
                    href="/register"
                    className="w-fit text-sm text-gray-600 transition-colors hover:translate-x-0.5 hover:text-red-600"
                  >
                    Sign Up
                  </Link>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <h2 className="mb-1 text-base font-semibold text-gray-900">
                  Customer Care
                </h2>

                {CUSTOMER_CARE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="w-fit text-sm text-gray-600 transition-colors hover:translate-x-0.5 hover:text-red-600"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="space-y-3 rounded-2xl border border-gray-200/80 bg-white p-5 shadow-2xs lg:col-span-4">
              <h2 className="text-base font-semibold text-gray-900">
                Subscribe to newsletter
              </h2>
              <p className="text-sm leading-relaxed text-gray-600">
                Subscribe to our latest newsletter to get news about special
                discounts.
              </p>

              <div className="space-y-3 pt-1">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-gray-300 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-gray-800 transition focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:outline-none"
                />

                <div className="flex items-start gap-2.5 text-xs text-gray-600 sm:text-sm">
                  <input
                    id="subscribe"
                    type="checkbox"
                    checked={isAgreed}
                    onChange={(e) => setIsAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-gray-300 text-red-600 focus:ring-red-500"
                  />
                  <label htmlFor="subscribe" className="cursor-pointer">
                    I agree to receive promotional emails.
                  </label>
                </div>

                <button
                  type="button"
                  onClick={handleSubscribe}
                  className="w-full cursor-pointer rounded-xl bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-700 sm:w-auto"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 bg-white px-4 py-6 pb-24 sm:px-6 lg:px-8 xl:pb-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 lg:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-gray-600">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                rel="noopener noreferrer"
                target="_blank"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-gray-300 text-sm transition-colors hover:border-red-600 hover:bg-red-50 hover:text-red-600"
              >
                <FontAwesomeIcon icon={social.icon} />
              </a>
            ))}
          </div>

          <p className="text-center text-xs text-gray-600 sm:text-sm">
            © 2026 - Kawsar Ecommerce Shop
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {PAYMENT_ICONS.map((icon) => (
              <img
                key={icon.id}
                src={cld(icon.src, 100)}
                alt={icon.alt}
                loading="lazy"
                decoding="async"
                className="h-6 w-auto object-contain"
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}