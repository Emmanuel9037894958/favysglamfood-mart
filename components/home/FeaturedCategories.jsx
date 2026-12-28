
import { products } from "@/config/products";
import ProductCard from "@/components/products/ProductCard";
import Link from "next/link";

export default function FeaturedProducts() {
  return (
    <section className="bg-[#faf9f6] px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#b18a4c]">
              FAVYSGLAM FOOD MART
            </p>

            <h2 className="mt-2 text-2xl font-extrabold text-[#173f32] sm:text-3xl">
              Featured Products
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Explore our everyday essentials.
            </p>
          </div>

          <Link
            href="/shop"
            className="shrink-0 rounded-full bg-[#173f32] px-5 py-3 text-xs font-bold text-white hover:bg-[#245743]"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
