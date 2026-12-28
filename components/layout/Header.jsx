
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  Search,
  ShoppingBag,
  UserRound,
  ChevronRight,
  MapPin,
  Phone,
} from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-[#faf9f6]">
        {/* ANNOUNCEMENT BAR */}
        <div className="hidden bg-[#173f32] py-2 text-center text-xs font-medium tracking-wide text-white sm:block">
          Welcome to FAVYSGLAM FOOD MART — Your everyday shopping destination.
        </div>

        {/* MAIN NAVBAR */}
        <div className="mx-auto flex h-[76px] w-full max-w-[1600px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-10">

          {/* LOGO */}
          <Link href="/" onClick={closeMenu} className="shrink-0">
            <span className="block whitespace-nowrap text-[15px] font-black tracking-tight text-[#173f32] sm:text-xl lg:text-2xl">
              FAVYSGLAMFOOD
            </span>

            <span className="block text-[10px] font-normal tracking-[0.38em] text-[#b18a4c]">
              MART
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden flex-1 items-center justify-center gap-5 xl:flex 2xl:gap-8">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-sm font-semibold text-[#39483f] transition hover:text-[#b18a4c]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* NAVBAR ACTIONS */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">

            {/* SEARCH */}
            <Link
              href="/shop"
              aria-label="Search products"
              className="flex size-9 shrink-0 items-center justify-center rounded-full text-[#173f32] transition hover:bg-[#173f32]/10 sm:size-10"
            >
              <Search size={20} />
            </Link>

            {/* ACCOUNT */}
            <Link
              href="/account"
              aria-label="My account"
              className="hidden size-10 shrink-0 items-center justify-center rounded-full text-[#173f32] transition hover:bg-[#173f32]/10 sm:flex"
            >
              <UserRound size={20} />
            </Link>

            {/* MY CART */}
            <Link
              href="/cart"
              aria-label="My Cart"
              className="flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#173f32] bg-[#173f32] px-2.5 text-white shadow-sm transition hover:bg-[#245743] sm:h-11 sm:gap-2 sm:px-4"
            >
              <ShoppingBag
                size={19}
                strokeWidth={2.5}
                className="shrink-0 text-white"
              />

              <span className="whitespace-nowrap text-xs font-extrabold text-white sm:text-sm">
                My Cart
              </span>
            </Link>

            {/* MOBILE / TABLET MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#173f32]/20 bg-white text-[#173f32] transition hover:bg-[#173f32] hover:text-white sm:size-10 xl:hidden"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {/* MOVING CONTACT BAR */}
        <div className="group overflow-hidden border-t border-white/10 bg-[#173f32] py-3 text-xs font-medium text-white sm:text-sm">
          <div className="contact-marquee flex">
            {[0, 1].map((item) => (
              <div
                key={item}
                aria-hidden={item === 1}
                className="flex shrink-0 items-center gap-7 px-5"
              >
                <span className="flex items-center gap-2">
                  <MapPin size={15} className="shrink-0 text-[#d6ae69]" />
                  Along Ifite-Isu Junction Road, Anambra State, Nigeria.
                </span>

                <span className="text-[#d6ae69]">•</span>

                <a
                  href="tel:+2348146182945"
                  tabIndex={item === 1 ? -1 : undefined}
                  className="flex items-center gap-2 transition hover:text-[#d6ae69]"
                >
                  <Phone size={14} className="shrink-0 text-[#d6ae69]" />
                  +234 8146182945
                </a>

                <span className="text-[#d6ae69]">•</span>

                <a
                  href="tel:+234 8146911913"
                  tabIndex={item === 1 ? -1 : undefined}
                  className="flex items-center gap-2 transition hover:text-[#d6ae69]"
                >
                  <Phone size={14} className="shrink-0 text-[#d6ae69]" />
                  +234 8146911913
                </a>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* BACKDROP */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 ${
          mobileOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* RIGHT SLIDE-OUT MENU */}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-[85%] max-w-[380px] flex-col border-l border-black/10 bg-[#faf9f6] shadow-2xl transition-transform duration-300 ease-in-out ${
          mobileOpen
            ? "translate-x-0"
            : "pointer-events-none translate-x-full"
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* MENU HEADER */}
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-black/10 px-5 sm:px-6">
          <Link href="/" onClick={closeMenu}>
            <span className="block text-lg font-black text-[#173f32]">
              FAVYSGLAMFOOD
            </span>

            <span className="block text-[10px] font-normal tracking-[0.38em] text-[#b18a4c]">
              MART
            </span>
          </Link>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="flex size-10 items-center justify-center rounded-full bg-[#173f32]/10 text-[#173f32] transition hover:bg-[#173f32] hover:text-white"
          >
            <X size={21} />
          </button>
        </div>

        {/* MENU CONTENT */}
        <div className="flex-1 overflow-y-auto px-6 py-7">
          <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-[#b18a4c]">
            Navigation
          </p>

          <nav className="flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="group flex items-center justify-between border-b border-black/5 py-5 transition"
              >
                <span className="text-base font-semibold text-[#173f32] transition group-hover:translate-x-1">
                  {item.label}
                </span>

                <ChevronRight
                  size={18}
                  className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#173f32]"
                />
              </Link>
            ))}
          </nav>

          {/* ACCOUNT AND CART */}
          <div className="mt-9 grid grid-cols-2 gap-3">
            <Link
              href="/account"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#173f32]/15 py-4 text-sm font-semibold text-[#173f32] transition hover:bg-[#173f32]/5"
            >
              <UserRound size={18} />
              Account
            </Link>

            <Link
              href="/cart"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#173f32] py-4 text-sm font-bold text-white transition hover:bg-[#245743]"
            >
              <ShoppingBag size={18} />
              My Cart
            </Link>
          </div>

          {/* CONTACT INFORMATION */}
          <div className="mt-9 border-t border-black/10 pt-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#b18a4c]">
              Contact information
            </p>

            <p className="flex gap-2 text-sm leading-6 text-[#173f32]">
              <MapPin size={17} className="mt-1 shrink-0" />
              Along Ifite-Isu Junction Road, Anambra State, Nigeria.
            </p>

            <a
              href="tel:+2348146182945"
              className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#173f32]"
            >
              <Phone size={16} />
              +234 8146182945
            </a>

            <a
              href="tel:+2348146911913"
              className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#173f32]"
            >
              <Phone size={16} />
              +234 8146911913
            </a>
          </div>
        </div>

        {/* MENU FOOTER */}
        <div className="shrink-0 border-t border-black/10 px-6 py-6">
          <p className="text-sm font-bold text-[#173f32]">
            FAVYSGLAM FOOD MART
          </p>

          <p className="mt-1 text-xs text-gray-500">
            Your everyday shopping destination.
          </p>
        </div>
      </aside>
    </>
  );
}
