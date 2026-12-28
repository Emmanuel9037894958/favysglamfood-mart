
"use client";

import { useState } from "react";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";

const faqs = [
  {
    question: "What products can I buy at FAVYSGLAM FOOD MART?",
    answer:
      "We offer a range of everyday essentials, including provisions, foodstuffs and household products. Browse our product collection to explore what's available.",
  },
  {
    question: "How can I place an order?",
    answer:
      "You can browse our products, add your preferred items to your cart and proceed to checkout to place your order.",
  },
  {
    question: "Do you offer home delivery?",
    answer:
      "Yes, home delivery is available. Please contact our team to confirm delivery availability and arrangements for your location.",
  },
  {
    question: "Can I pick up my order from the store?",
    answer:
      "Yes, store pickup is available. Contact us after placing your order to confirm the pickup arrangements.",
  },
  {
    question: "Where is FAVYSGLAM FOOD MART located?",
    answer:
      "We are located along Ifite-Isu Junction Road, Anambra State, Nigeria.",
  },
  {
    question: "How can I contact FAVYSGLAM FOOD MART?",
    answer:
      "You can reach us by phone or WhatsApp on +234 814 618 2945 or +234 907 506 2711.",
  },
  {
    question: "How do I know if a product is available?",
    answer:
      "Please check the product listing or contact our team to confirm current availability before placing your order.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-white px-5 py-2 sm:px-8 lg:px-16 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

        {/* LEFT INTRODUCTION */}
        <div>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d6ae69]/15 text-green-700">
            <MessageCircleQuestion size={25} />
          </div>

          <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-[#a27b43]">
            Need Some Answers?
          </p>

          <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#173f32] sm:text-4xl lg:text-5xl">
            Frequently Asked
            <span className="mt-2 block font-light italic text-[#a27b43]">
              Questions.
            </span>
          </h2>

          <p className="mt-6 max-w-md text-sm leading-8 text-[#68736c] sm:text-base">
            Find answers to common questions about shopping, ordering,
            delivery and our services at FAVYSGLAM FOOD MART.
          </p>

          <div className="mt-9 border-l-2 border-[#d6ae69] pl-5">
            <p className="text-sm font-semibold text-[#173f32]">
              Still have questions?
            </p>
            <p className="mt-2 text-sm leading-7 text-[#68736c]">
              Our team is available to help you with your shopping enquiries.
            </p>

            <a
              href="https://wa.me/2348146182945"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#176b46] transition-colors hover:text-[#a27b43]"
            >
              Contact us on WhatsApp
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* RIGHT FAQ ACCORDION */}
        <div className="space-y-3">
          {faqs.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                  isOpen
                    ? "border-[#d6ae69]/60 bg-[#faf9f6]"
                    : "border-[#173f32]/10 bg-white hover:border-[#d6ae69]/50"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(isOpen ? -1 : index)
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                >
                  <span className="text-sm font-semibold leading-6 text-[#173f32] sm:text-base">
                    {item.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-[#173f32] text-[#d6ae69]"
                        : "bg-[#173f32]/5 text-[#173f32]"
                    }`}
                  >
                    <ChevronDown size={18} />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-6 text-sm leading-8 text-[#68736c] sm:px-6">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
