
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";
import { useCart } from "@/hooks/useCart";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(price);

export default function CartPage() {
  const {
    items,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
    totalItems,
    subtotal,
  } = useCart();

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <section className="bg-[#173f32] px-5 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d6ae69]">
            YOUR SHOPPING BAG
          </p>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            My Cart
          </h1>
          <p className="mt-3 text-sm text-white/70">
            Review your selected products before checkout.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {items.length === 0 ? (
          <div className="rounded-3xl border border-gray-100 bg-white px-5 py-20 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#173f32]/5">
              <ShoppingBag size={35} className="text-[#173f32]" />
            </div>

            <h2 className="mt-6 text-2xl font-extrabold text-[#173f32]">
              Your cart is empty
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
              You haven't added anything to your shopping cart yet.
              Explore our products and find what you need.
            </p>

            <Link
              href="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#173f32] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#245743]"
            >
              <ShoppingCart size={17} />
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5 sm:p-6">
                <div>
                  <h2 className="text-lg font-extrabold text-[#173f32]">
                    Shopping Items
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    {totalItems} item(s) in your cart
                  </p>
                </div>

                <button
                  type="button"
                  onClick={clearCart}
                  className="flex items-center gap-2 text-xs font-bold text-red-500 hover:text-red-700"
                >
                  <Trash2 size={15} />
                  Clear Cart
                </button>
              </div>

              <div className="divide-y divide-gray-100">
                {items.map((item) => (
                  <article
                    key={item.itemId}
                    className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-6"
                  >
                    <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl bg-[#f4f2ec] sm:h-24 sm:w-24">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-[#173f32]">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Option: {item.optionName}
                      </p>

                      <p className="mt-2 text-sm font-extrabold text-[#173f32]">
                        {formatPrice(item.price)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <div className="flex items-center rounded-xl border border-gray-200">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() => decreaseQuantity(item.itemId)}
                          className="p-2.5 text-[#173f32] hover:bg-gray-50"
                        >
                          <Minus size={15} />
                        </button>

                        <span className="min-w-8 text-center text-sm font-bold text-[#173f32]">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => increaseQuantity(item.itemId)}
                          className="p-2.5 text-[#173f32] hover:bg-gray-50"
                        >
                          <Plus size={15} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.itemId)}
                        className="flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>

                    <div className="text-right sm:min-w-28">
                      <p className="text-xs text-gray-400">
                        Item total
                      </p>
                      <p className="mt-1 font-extrabold text-[#173f32]">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="border-t border-gray-100 p-5">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#173f32] hover:text-[#b18a4c]"
                >
                  Continue Shopping
                  <ArrowRight size={16} />
                </Link>
              </div>
            </section>

            <aside className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:sticky lg:top-24">
              <h2 className="text-xl font-extrabold text-[#173f32]">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between text-sm">
                <span className="text-gray-500">Items ({totalItems})</span>
                <span className="font-bold text-[#173f32]">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <div className="mt-4 flex justify-between text-sm">
                <span className="text-gray-500">Delivery</span>
                <span className="font-semibold text-[#173f32]">
                  Calculated at checkout
                </span>
              </div>

              <div className="my-6 border-t border-dashed border-gray-200" />

              <div className="flex items-center justify-between">
                <span className="font-bold text-[#173f32]">
                  Subtotal
                </span>
                <span className="text-xl font-extrabold text-[#173f32]">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <p className="mt-3 text-xs leading-5 text-gray-400">
                Delivery charges and final order details will be
                confirmed during checkout.
              </p>

              <Link
                href="/checkout"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#173f32] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#245743]"
              >
                Proceed to Checkout
                <ArrowRight size={17} />
              </Link>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
