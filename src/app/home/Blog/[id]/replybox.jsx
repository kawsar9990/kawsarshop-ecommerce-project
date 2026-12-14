"use client";

import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faReply } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "@/src/context/AuthContext";
import LoginPopup from "@/src/features/auth/Login";

function cldAvatar(url, width = 80) {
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

const DEFAULT_AVATAR_URL =
  "https://res.cloudinary.com/dkmzakgx2/image/upload/v1797256327/5_e6b4t6.jpg";

const STORAGE_KEY = "kawsarshop_blog_reviews_v1";

export default function BlogReply() {
  const { user } = useAuth();
  const [openLogin, setOpenLogin] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [replyIndex, setReplyIndex] = useState(null);
  const [saveInfo, setSaveInfo] = useState(false);

  const [form, setForm] = useState({
    comment: "",
    name: "",
    email: "",
    web: "",
  });

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setReviews(parsed);
        }
      }
    } catch {

    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {
    }
  }, [reviews, hydrated]);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (parentIndex = null) => {
    if (!user) {
      setOpenLogin(true);
      return;
    }

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.comment.trim() ||
      !form.web.trim()
    ) {
      return;
    }

    const now = new Date();
    const newEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: form.name.trim(),
      email: form.email.trim(),
      web: form.web.trim(),
      comment: form.comment.trim(),
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString(),
      replies: [],
    };

    if (parentIndex === null) {
      setReviews((prev) => [newEntry, ...prev]);
    } else {
      setReviews((prev) =>
        prev.map((item, idx) =>
          idx === parentIndex
            ? { ...item, replies: [...(item.replies || []), newEntry] }
            : item
        )
      );
      setReplyIndex(null);
    }

    setForm((prev) => ({
      comment: "",
      name: saveInfo ? prev.name : "",
      email: saveInfo ? prev.email : "",
      web: saveInfo ? prev.web : "",
    }));
  };

  const avatarSrc = cldAvatar(DEFAULT_AVATAR_URL, 80);

  return (
    <div className="bg-white pt-10">
      <div className="flex flex-col gap-20">
        {/* Comments Box */}
        <section className="rounded-md border border-gray-400 p-7">
          <div className="flex items-center gap-2 pb-7 font-serif text-2xl font-bold">
            <span className="font-sans">{reviews.length}</span> Comment
          </div>

          <div className="flex flex-col gap-5">
            {/* Default Static Comment */}
            <div className="flex gap-2">
              <div>
                <img
                  src={avatarSrc}
                  alt="Kawsar avatar"
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 rounded-full object-cover"
                />
              </div>
              <div className="w-full">
                <div className="flex w-full items-center justify-between">
                  <span className="font-serif text-[10px] font-bold md:text-[20px]">
                    Kawsar
                  </span>
                  <span className="text-[10px] text-gray-500 md:text-[20px]">
                    20/03/2007 at 12:00 pm
                  </span>
                </div>
                <p className="text-[10px] md:text-[20px]">test</p>
                <button
                  type="button"
                  aria-label="Reply to Kawsar"
                  className="h-10 w-10 cursor-pointer rounded-full border border-gray-400 hover:border-0 hover:bg-orange-400"
                >
                  <FontAwesomeIcon className="rounded-full" icon={faReply} />
                </button>
              </div>
            </div>

            {/* Dynamic Comments */}
            <div className="flex flex-col gap-5">
              {reviews.map((r, i) => (
                <div key={r.id} className="flex flex-col gap-2">
                  {/* Main Comment */}
                  <div className="flex gap-2">
                    <div>
                      <img
                        src={avatarSrc}
                        alt={`${r.name} avatar`}
                        loading="lazy"
                        decoding="async"
                        className="h-12 w-12 rounded-full object-cover"
                      />
                    </div>
                    <div className="w-full">
                      <div className="flex w-full items-center justify-between">
                        <span className="font-serif text-[10px] font-bold md:text-[20px]">
                          {r.name}
                        </span>
                        <span className="text-[10px] text-gray-500 md:text-[20px]">
                          {r.date} {r.time}
                        </span>
                      </div>
                      <p className="text-[10px] md:text-[20px]">{r.comment}</p>
                      <button
                        type="button"
                        aria-label={`Reply to ${r.name}`}
                        onClick={() => setReplyIndex(i)}
                        className="h-10 w-10 cursor-pointer rounded-full border border-gray-400 hover:border-0 hover:bg-orange-400"
                      >
                        <FontAwesomeIcon
                          className="rounded-full"
                          icon={faReply}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Replies */}
                  {Array.isArray(r.replies) && r.replies.length > 0 && (
                    <div className="mt-3 ml-10 flex flex-col gap-3">
                      {r.replies.map((rr) => (
                        <div key={rr.id} className="flex w-full gap-2">
                          <img
                            src={avatarSrc}
                            alt={`${rr.name} avatar`}
                            loading="lazy"
                            decoding="async"
                            className="h-10 w-10 rounded-full object-cover"
                          />
                          <div className="w-full">
                            <div className="flex w-full items-center justify-between">
                              <span className="font-serif text-[10px] font-bold md:text-[20px]">
                                {rr.name}
                              </span>
                              <span className="text-[10px] text-gray-500 md:text-[20px]">
                                {rr.date} {rr.time}
                              </span>
                            </div>
                            <p className="text-[10px] md:text-[16px]">
                              {rr.comment}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reply Form */}
                  {replyIndex === i && (
                    <div className="mt-3 rounded-md border border-gray-400 p-5">
                      <p className="flex items-center justify-between font-serif text-lg font-bold">
                        <span>Reply to {r.name}</span>
                        <button
                          type="button"
                          className="cursor-pointer text-[10px] font-bold text-red-500"
                          onClick={() => setReplyIndex(null)}
                        >
                          Cancel
                        </button>
                      </p>
                      <div className="flex flex-col gap-3 pt-3">
                        <textarea
                          name="comment"
                          placeholder="Comment *"
                          value={form.comment}
                          onChange={handleInput}
                          className="rounded-md border border-gray-400 p-3 outline-red-400"
                        />
                        <input
                          type="text"
                          name="name"
                          placeholder="Name *"
                          value={form.name}
                          onChange={handleInput}
                          className="rounded-md border border-gray-400 p-3 outline-red-400"
                        />
                        <input
                          type="email"
                          name="email"
                          placeholder="Email *"
                          value={form.email}
                          onChange={handleInput}
                          className="rounded-md border border-gray-400 p-3 outline-red-400"
                        />
                        <input
                          type="url"
                          name="web"
                          placeholder="Website *"
                          value={form.web}
                          onChange={handleInput}
                          className="rounded-md border border-gray-400 p-3 outline-red-400"
                        />
                        <button
                          type="button"
                          onClick={() => handleSubmit(i)}
                          className="mt-3 cursor-pointer rounded-md bg-red-500 p-3 font-bold text-white"
                        >
                          Post Reply
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comment Input Box */}
        <div className="pt-10">
          <div className="rounded-md border border-gray-400 p-7">
            <p className="font-serif text-2xl font-bold">Leave a Reply</p>
            <p className="pt-3 font-sans text-[10px] text-gray-500">
              Your email address will not be published. Required fields are
              marked *
            </p>
            <div className="flex flex-col justify-start pt-5">
              <div className="flex flex-col gap-3">
                <label
                  htmlFor="cm"
                  className="cursor-pointer font-serif font-bold"
                >
                  Comment *
                </label>
                <textarea
                  name="comment"
                  id="cm"
                  value={form.comment}
                  onChange={handleInput}
                  className="rounded-md border border-gray-400 p-3 outline-red-400"
                />
              </div>
              <div className="flex flex-col gap-3 pt-5">
                <label
                  htmlFor="nm"
                  className="cursor-pointer font-serif font-bold"
                >
                  Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={handleInput}
                  name="name"
                  id="nm"
                  className="rounded-md border border-gray-400 p-3 outline-red-400"
                />
              </div>
              <div className="flex flex-col gap-3 pt-5">
                <label
                  htmlFor="em"
                  className="cursor-pointer font-serif font-bold"
                >
                  Email *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={handleInput}
                  name="email"
                  id="em"
                  className="rounded-md border border-gray-400 p-3 outline-red-400"
                />
              </div>
              <div className="flex flex-col gap-3 pt-5">
                <label
                  htmlFor="ur"
                  className="cursor-pointer font-serif font-bold"
                >
                  Website *
                </label>
                <input
                  value={form.web}
                  onChange={handleInput}
                  type="url"
                  name="web"
                  id="ur"
                  className="rounded-md border border-gray-400 p-3 outline-red-400"
                />
              </div>
              <div className="flex flex-row items-start justify-start gap-2 pt-5 pb-5">
                <input
                  type="checkbox"
                  id="ck"
                  checked={saveInfo}
                  onChange={(e) => setSaveInfo(e.target.checked)}
                />
                <label
                  htmlFor="ck"
                  className="cursor-pointer select-none"
                >
                  Save my name, email, and website in this browser for the next
                  time I comment.
                </label>
              </div>
              <button
                type="button"
                onClick={() => handleSubmit(null)}
                className="cursor-pointer rounded-md bg-red-500 p-3 font-bold text-white"
              >
                Post Comment
              </button>
            </div>
          </div>
        </div>
      </div>

      <LoginPopup open={openLogin} setOpen={setOpenLogin} />
    </div>
  );
}