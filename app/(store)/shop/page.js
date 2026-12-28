
"use client";

import { useMemo, useState, useEffect } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";

import { products } from "@/config/products";
import ProductCard from "@/components/products/ProductCard";

const PRODUCTS_PER_PAGE = 15;

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((product) => product.category))],
    []
  );

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const totalPages = Math.ceil(
    filteredProducts.length / PRODUCTS_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, category]);

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  function goToPage(page) {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className="min-h-screen bg-[#faf9f6]">
      {/* SHOP HEADER */}
      <section className="bg-[#173f32] px-5 py-14 text-white sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d6ae69]">
            FAVYSGLAM FOOD MART
          </p>

          <h1 className="mt-4 text-3xl font-black sm:text-5xl">
            Explore Our Products
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
            Shop everyday provisions, foodstuffs, drinks, household
            essentials and more.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold text-white/80">
            <span>{filteredProducts.length} products available</span>
            <span>•</span>
            <span>{totalPages} pages</span>
          </div>
        </div>
      </section>

      {/* SEARCH AND FILTER */}
      <section className="px-4 py-8 sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-[1400px] gap-4 md:grid-cols-[1fr_280px]">
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search for rice, milk, Maggi, detergent..."
              className="w-full rounded-xl border border-[#e7e4dc] bg-white py-4 pl-12 pr-4 text-sm text-[#173f32] outline-none focus:border-[#173f32]"
            />
          </div>

          <div className="relative">
            <SlidersHorizontal
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full appearance-none rounded-xl border border-[#e7e4dc] bg-white py-4 pl-11 pr-4 text-sm text-[#173f32] outline-none focus:border-[#173f32]"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Categories" : item}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* PRODUCT LIST */}
      <section className="px-4 pb-16 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black text-[#173f32] sm:text-2xl">
                {category === "All" ? "All Products" : category}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {filteredProducts.length === 0
                  ? "No products found"
                  : `Showing ${startIndex + 1}–${Math.min(
                      startIndex + PRODUCTS_PER_PAGE,
                      filteredProducts.length
                    )} of ${filteredProducts.length} products`}
              </p>
            </div>

            <span className="text-xs font-semibold text-[#173f32]">
              Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
            </span>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-20 text-center">
              <h3 className="text-lg font-bold text-[#173f32]">
                No products found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Try another product name or choose a different category.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
                className="mt-5 rounded-lg bg-[#173f32] px-6 py-3 text-sm font-bold text-white"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* NUMBERED PAGINATION */}
          {totalPages > 1 && (
            <nav
              aria-label="Product pages"
              className="mt-12 flex flex-wrap items-center justify-center gap-2"
            >
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#e5e2d9] bg-white text-[#173f32] transition hover:bg-[#173f32] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft size={18} />
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  aria-current={currentPage === page ? "page" : undefined}
                  className={`h-11 min-w-11 rounded-lg px-3 text-sm font-bold transition ${
                    currentPage === page
                      ? "bg-[#173f32] text-white shadow-md"
                      : "border border-[#e5e2d9] bg-white text-[#173f32] hover:bg-[#eeeae0]"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#e5e2d9] bg-white text-[#173f32] transition hover:bg-[#173f32] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronRight size={18} />
              </button>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
