
"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingCart, Check, ChevronDown } from "lucide-react";
import { useCart } from "@/hooks/useCart";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(price);

export default function ProductCard({ product }) {
  const [selectedOptionId, setSelectedOptionId] = useState(
    product.options?.length === 1 ? product.options[0].id : ""
  );
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const selectedOption = product.options?.find(
    (option) => option.id === selectedOptionId
  );

  const canAdd =
    selectedOption &&
    Number.isFinite(selectedOption.price) &&
    selectedOption.price > 0;

  function handleAddToCart() {
    if (!canAdd) return;

    addItem(product, selectedOption);
    setAdded(true);

    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <article className="group overflow-hidden rounded-xl border border-[#e9e7df] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* PRODUCT IMAGE */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#f4f2ec]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-[#173f32]">
          {product.category}
        </span>
      </div>

      {/* PRODUCT DETAILS */}
      <div className="p-3">
        <h3 className="text-sm font-bold leading-5 text-[#173f32] sm:text-base">
          {product.name}
        </h3>

        {product.description && (
          <p className="mt-1 text-xs leading-4 text-gray-500 line-clamp-2">
            {product.description}
          </p>
        )}

        {/* PRODUCT OPTION */}
        <div className="mt-2">
          <label
            htmlFor={`option-${product.id}`}
            className="mb-1 block text-[11px] font-semibold text-[#39483f]"
          >
            Select option
          </label>

          <div className="relative">
            <select
              id={`option-${product.id}`}
              value={selectedOptionId}
              onChange={(event) => setSelectedOptionId(event.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-200 bg-[#faf9f6] px-2.5 py-2 pr-8 text-xs text-[#173f32] outline-none focus:border-[#173f32]"
            >
              <option value="">Choose an option</option>

              {product.options?.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.name}
                </option>
              ))}
            </select>

            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500"
            />
          </div>
        </div>

        {/* PRICE */}
        <div className="mt-2">
          {selectedOption ? (
            Number.isFinite(selectedOption.price) &&
            selectedOption.price > 0 ? (
              <span className="text-base font-extrabold text-[#173f32]">
                {formatPrice(selectedOption.price)}
              </span>
            ) : (
              <span className="text-[11px] font-medium text-amber-700">
                Price will be updated
              </span>
            )
          ) : (
            <span className="text-[11px] text-gray-400">
              Select option to view price
            </span>
          )}
        </div>

        {/* ADD TO CART */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!canAdd}
          className={`mt-2 flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition ${
            canAdd
              ? "bg-[#173f32] text-white hover:bg-[#245743]"
              : "cursor-not-allowed bg-gray-100 text-gray-400"
          }`}
        >
          {added ? (
            <>
              <Check size={15} />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart size={15} />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </article>
  );
}
