"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/config/products";
import FAQ from "@/components/FAQ";
import CustomersReview from "@/components/CustomersReview";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

const PRODUCTS_PER_PAGE = 16;

const slides = [
  {
    image: "/image7.jpg",
    title: "Your everyday shopping starts here.",
    description:
      "Discover a convenient way to shop for provisions, foodstuffs and everyday essentials.",
  },
  {
    image: "/image2.jpg",
    title: "Everything your home needs.",
    description:
      "Find the everyday products you need to keep your home comfortable and your family happy.",
  },
  {
    image: "/image3.jpg",
    title: "Good products. Better shopping.",
    description:
      "Enjoy a simple shopping experience as you discover products for your everyday needs.",
  },
  {
    image: "/image8.jpg",
    title: "Your shopping, made easier.",
    description:
      "Browse our collection, choose what you need and place your order from the comfort of your home.",
  },
  {
    image: "/image5.jpg",
    title: "Your needs, just a click away.",
    description:
      "Shop your favourite everyday essentials with convenient delivery and store pickup options.",
  },
  {
    image: "/image6.jpg",
    title: "A better way to shop every day.",
    description:
      "From household provisions to everyday essentials, find what you need in one convenient place.",
  },
];

export default function HomePage() {
  const [current, setCurrent] = useState(0);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  // AUTOMATIC HERO SLIDER
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((previous) => (previous + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // PRODUCT CATEGORIES
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(products.map((product) => product.category)),
    ].filter(Boolean);

    return ["All", ...uniqueCategories];
  }, []);

  // SEARCH AND CATEGORY FILTERING
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm);

      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  // PAGINATION
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const displayedProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE,
  );

  // RESET PAGE WHEN SEARCH OR CATEGORY CHANGES
  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedCategory]);

  return (
    <>
      {/* HERO SLIDER */}
      <section className="relative w-full overflow-hidden">
        <div className="relative h-[600px] min-h-[500px] w-full bg-black sm:h-[650px] lg:h-[calc(100vh-76px)]">
          {slides.map((slide, index) => (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                index === current
                  ? "translate-x-0 opacity-100"
                  : index < current
                    ? "-translate-x-full opacity-0"
                    : "translate-x-full opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                sizes="100vw"
                quality={90}
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-black/40" />

              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent" />
            </div>
          ))}

          {/* HERO TEXT */}
          <div
            key={current}
            className="absolute inset-0 z-10 flex items-center px-6 sm:px-12 lg:px-20 xl:px-28"
          >
            <div className="max-w-3xl text-white">
              <h1 className="text-4xl font-black leading-[1.12] sm:text-5xl md:text-6xl lg:text-7xl">
                {slides[current].title}
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-7 text-white/90 sm:text-base md:text-lg">
                {slides[current].description}
              </p>

              <a
                href="#products"
                className="mt-9 inline-flex items-center rounded-full bg-[#d6ae69] px-8 py-4 text-sm font-bold text-[#173f32] transition duration-300 hover:bg-white"
              >
                Start shopping
              </a>
            </div>
          </div>

          {/* SLIDER INDICATORS */}
          <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all ${
                  current === index ? "w-9 bg-[#d6ae69]" : "w-2 bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT FAVYSGLAM WELCOME SECTION */}
      <section className="relative overflow-hidden bg-[#faf9f6] px-5 py-8 sm:px-8 lg:px-16 lg:py-28">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#d6ae69]/20" />

        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#a27b43] sm:text-sm">
            Welcome to FAVYSGLAM FOOD MART
          </p>

          <h2 className="mt- text-3xl font-semibold leading-tight tracking-tight text-[#173f32] sm:text-5xl lg:text-6xl">
            Everyday essentials,
            <span className=" block font-light italic text-[#a27b43]">
              exceptional convenience.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#68736c] sm:text-lg sm:leading-9">
            Welcome to FAVYSGLAM FOOD MART, your one-stop shop for everyday
            needs. Discover provisions, foodstuffs and household essentials
            brought together to make shopping easier for you and your family.
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-[#68736c] sm:text-base">
            Shop from the comfort of your home, arrange convenient delivery or
            visit our store. We are here to make your everyday shopping
            experience simple and convenient.
          </p>
        </div>
      </section>

      {/* ALL PRODUCTS */}
      <section
        id="products"
        className="w-full bg-[#faf9f6] px-4 py-1 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1500px]">
          {/* SECTION HEADING */}
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b18a4e]">
              FAVYSGLAM FOOD MART
            </p>

            <h2 className="mt-2 text-3xl font-black text-[#173f32] sm:text-4xl">
              Shop Our Products
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Discover provisions and everyday essentials for your home.
            </p>
          </div>

          {/* SEARCH */}
          <div className="relative mb-6 max-w-2xl">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search for rice, milk, oil, beverages..."
              className="w-full rounded-xl border border-[#e5e2d9] bg-white py-4 pl-12 pr-4 text-sm text-[#173f32] outline-none transition focus:border-[#173f32] focus:ring-2 focus:ring-[#173f32]/10"
            />
          </div>

          {/* CATEGORY FILTERS */}
          <div className="mb-7 flex gap-2 overflow-x-auto pb-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-full px-5 py-3 text-xs font-bold transition ${
                  selectedCategory === category
                    ? "bg-[#173f32] text-white"
                    : "border border-[#e5e2d9] bg-white text-[#173f32] hover:border-[#173f32]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* PRODUCT GRID */}
          {displayedProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
              {displayedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-20 text-center">
              <Search size={38} className="mx-auto text-gray-300" />

              <h3 className="mt-4 text-xl font-bold text-[#173f32]">
                No products found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Try another product name or category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                  setCurrentPage(1);
                }}
                className="mt-5 rounded-full bg-[#173f32] px-6 py-3 text-sm font-bold text-white"
              >
                View all products
              </button>
            </div>
          )}

          {/* PAGINATION - ONLY BELOW PRODUCTS */}
          {totalPages > 1 && (
            <div className="mt-10 flex justify-center">
              <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-[#e9e5dc] bg-white p-3">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((page) => Math.max(1, page - 1))
                  }
                  disabled={currentPage === 1}
                  aria-label="Previous page"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#173f32] transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft size={18} />
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1,
                ).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => {
                      setCurrentPage(page);

                      document.getElementById("products")?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }}
                    className={`h-9 min-w-9 shrink-0 rounded-lg px-2 text-sm font-bold transition ${
                      currentPage === page
                        ? "bg-[#173f32] text-white"
                        : "text-[#173f32] hover:bg-gray-100"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((page) => Math.min(totalPages, page + 1))
                  }
                  disabled={currentPage === totalPages}
                  aria-label="Next page"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#173f32] transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
      {/* <CustomersReview /> */}

      <FAQ />
      <CustomersReview />
    </>
  );
}
