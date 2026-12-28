
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/config/products";
import ProductCard from "@/components/products/ProductCard";

export default function FeaturedProducts() {
  return (
    <section className="bg-white px-4 py-16 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-[1400px]">

        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b18a4c]">
              FAVYSGLAM FOOD MART
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#173f32] sm:text-4xl">
              Featured Products
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-7 text-gray-500">
              Discover some of the everyday essentials available
              at our store.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-[#173f32] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#245743]"
          >
            View All Products
            <ArrowRight size={17} />
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-gray-500">
            Products will appear here soon.
          </p>
        )}

      </div>
    </section>
  );
}
