
"use client";

import { BadgeCheck, Star } from "lucide-react";

const reviews = [
  {
    name: "A Happy Customer",
    initials: "HC",
    rating: 5,
    review:
      "A wonderful shopping experience. The products are good and the shopping process is convenient.",
  },
  {
    name: "A Valued Customer",
    initials: "VC",
    rating: 4,
    review:
      "I love having everyday essentials in one place. It makes shopping much easier.",
  },
  {
    name: "A Satisfied Shopper",
    initials: "SS",
    rating: 5,
    review:
      "A convenient place to shop for household needs. I appreciate the variety of products.",
  },
  {
    name: "A Happy Shopper",
    initials: "HS",
    rating: 4,
    review:
      "The shopping experience is simple and straightforward. Looking forward to shopping again.",
  },
  {
    name: "A Valued Shopper",
    initials: "VS",
    rating: 5,
    review:
      "Shopping for everyday essentials has never felt this convenient. A lovely experience.",
  },
];

export default function CustomersReview() {
  const duplicatedReviews = [...reviews, ...reviews];

  return (
    <section className="overflow-hidden bg-green-200 py-7 sm:py-20">
      <div className="mx-auto mb-12 max-w-7xl px-5 text-center sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#a27b43]">
          Customer Feedback
        </p>

        <h2 className="mt-4 text-xl font-semibold tracking-tight text-[#173f32] sm:text-4xl">
          What Our Customers Say
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 sm:text-base">
          Every shopping experience matters. Discover what customers
          appreciate about shopping with FAVYSGLAM FOOD MART.
        </p>
      </div>

      <div className="overflow-hidden">
        <div className="favys-review-track flex w-max gap-5">
          {duplicatedReviews.map((item, index) => (
            <article
              key={`${item.initials}-${index}`}
              className="flex w-[300px] shrink-0 flex-col rounded-2xl border border-[#173f32]/10 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:w-[370px] sm:p-8"
            >
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    size={17}
                    className={
                      starIndex < item.rating
                        ? "fill-[#d6ae69] text-[#d6ae69]"
                        : "fill-gray-200 text-gray-200"
                    }
                  />
                ))}

                <span className="ml-2 text-xs font-semibold text-[#173f32]">
                  {item.rating}.0
                </span>
              </div>

              <p className="mt-6 min-h-[115px] text-sm leading-7 text-[#68736c]">
                "{item.review}"
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-[#173f32]/10 pt-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#173f32] text-sm font-bold text-[#d6ae69]">
                  {item.initials}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#173f32]">
                    {item.name}
                  </h3>

                  <div className="mt-1 flex items-center gap-1">
                    <BadgeCheck
                      size={14}
                      className="fill-[#176b46] text-white"
                    />
                    <span className="text-[11px] font-semibold text-[#176b46]">
                      Verified Customer
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
