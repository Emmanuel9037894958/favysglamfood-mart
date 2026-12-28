import Link from "next/link";
import { products } from "@/config/products";
import ProductCard from "@/components/products/ProductCard";
import { ArrowRight, ShoppingBag } from "lucide-react";

const categoryGroups = products.reduce((groups, product) => {
  const category = product.category;

  if (!groups[category]) {
    groups[category] = [];
  }

  groups[category].push(product);

  return groups;
}, {});

const categories = Object.entries(categoryGroups).map(([name, items]) => ({
  name,
  items,
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
}));

export default function CategoriesPage() {
  return (
    <main className="min-h-screen bg-[#faf9f6]">
      {/* PAGE HEADER */}
      <section className="bg-[#173f32] px-5 py-20 text-center text-white sm:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d6ae69]">
          Explore Our Collection
        </p>

        <h1 className="mt-5 text-4xl font-semibold sm:text-5xl lg:text-6xl">
          Shop by Category
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/70 sm:text-base">
          Discover everyday provisions, foodstuffs and household essentials.
          Find what you need from our range of product categories.
        </p>
      </section>

      {/* CATEGORY NAVIGATION */}

      {/* CATEGORY NAVIGATION */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 bg-black">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a27b43]">
            Browse Categories
          </p>

          <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
            Find Your Everyday Essentials
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`#${category.slug}`}
              className="group flex min-h-32 flex-col justify-between rounded-xl border border-[#173f32]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d6ae69] hover:shadow-md"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#173f32]/5 text-[#a27b43]">
                <ShoppingBag size={18} />
              </div>

              <div className="mt-5 flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#173f32]">
                  {category.name}
                </h3>

                <ArrowRight
                  size={15}
                  className="shrink-0 text-[#a27b43] transition-transform group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PRODUCTS BY CATEGORY */}
      <section className="mx-auto max-w-7xl space-y-16 px-5 pb-20 sm:px-8">
        {categories.map((category) => (
          <div key={category.slug} id={category.slug} className="scroll-mt-24">
            <div className="mb-7 flex items-end justify-between gap-4 border-b border-[#173f32]/10 pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a27b43] py-4">
                  Explore Collection
                </p>

                <h2 className="mt-2 text-2xl font-semibold text-[#173f32] sm:text-3xl">
                  {category.name}
                </h2>
              </div>

              <Link
                href="/shop"
                className="flex shrink-0 items-center gap-2 text-xs font-bold text-[#176b46] transition-colors hover:text-[#a27b43] sm:text-sm"
              >
                Shop All
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
              {category.items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
