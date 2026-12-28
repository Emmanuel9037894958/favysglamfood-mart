
import Link from "next/link";
import {
  MapPin,
  Phone,
  ArrowUpRight,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#102c23] text-white">

      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: "url('/image2.jpg')",
        }}
      />

      {/* DARK GREEN OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#102c23]/95 via-[#173f32]/90 to-[#081c16]/95" />

      {/* DECORATIVE ELEMENTS */}
      <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-96 w-96 rounded-full border border-[#d6ae69]/15" />
      <div className="pointer-events-none absolute -right-24 top-16 -z-10 h-64 w-64 rounded-full border border-[#d6ae69]/10" />

      {/* MAIN FOOTER */}
      <div className="container-width py-16 sm:py-20">

        {/* BRAND SECTION */}
        <div className="grid gap-12 border-b border-white/15 pb-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">

          <div>
            <Link href="/" className="inline-block">
              <span className="block text-3xl font-black tracking-tight sm:text-4xl">
                FAVYS<span className="text-[#d6ae69]">GLAM</span>
              </span>

              <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.42em] text-white/70">
                Food Mart
              </span>
            </Link>

            <p className="mt-5 max-w-lg text-sm leading-8 text-white/70 sm:text-base">
              Your one-stop shop for everyday needs. Discover provisions,
              foodstuffs and household essentials in one convenient shopping
              destination. We make everyday shopping simpler for you and
              your family.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-8 flex flex-wrap items-center gap-3">

              <a
                href="https://wa.me/2348146182945"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-[#d6ae69] hover:bg-[#d6ae69] hover:text-[#173f32]"
              >
                <MessageCircle size={19} />
              </a>

            </div>
          </div>

          {/* FEATURE SECTION */}
          <div className="flex flex-col justify-center rounded-2xl border border-white/15 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-9">

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d6ae69]">
              Everyday Shopping
            </p>

            <h2 className="mt-4 max-w-md text-2xl font-semibold leading-snug sm:text-3xl">
              Everything you need,
              <span className="block font-light italic text-[#d6ae69]">
                all in one place.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/65">
              Explore our collection of provisions, foodstuffs and household
              essentials.
            </p>

            <Link
              href="/shop"
              className="mt-7 inline-flex w-fit items-center gap-3 border-b border-[#d6ae69] pb-2 text-sm font-bold text-[#d6ae69] transition-all hover:gap-5"
            >
              Explore our products
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        {/* FOOTER NAVIGATION */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-4 sm:gap-x-12 lg:gap-x-20">

          {/* EXPLORE */}
          <div>
            <h2 className="mb-7 text-lg font-bold uppercase tracking-[0.16em] text-[#d6ae69]">
              Explore
            </h2>

            <ul className="space-y-4 text-sm text-white/70">
              <li>
                <Link href="/" className="transition-colors hover:text-[#d6ae69]">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/shop" className="transition-colors hover:text-[#d6ae69]">
                  Shop All Products
                </Link>
              </li>

              <li>
                <Link href="/categories" className="transition-colors hover:text-[#d6ae69]">
                  Categories
                </Link>
              </li>

              <li>
                <Link href="/about" className="transition-colors hover:text-[#d6ae69]">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* CUSTOMER SERVICE */}
          <div>
            <h2 className="mb-7 text-sm font-bold uppercase tracking-[0.16em] text-[#d6ae69]">
              Customer Service
            </h2>

            <ul className="space-y-4 text-sm text-white/70">
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#d6ae69]">
                  Contact Us
                </Link>
              </li>

              <li>
                <Link href="/account/orders" className="transition-colors hover:text-[#d6ae69]">
                  Track Orders
                </Link>
              </li>

              <li>
                <Link href="/account" className="transition-colors hover:text-[#d6ae69]">
                  My Account
                </Link>
              </li>

              <li>
                <Link href="/cart" className="transition-colors hover:text-[#d6ae69]">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT INFORMATION */}
          <div>
            <h2 className="mb-7 text-sm font-bold uppercase tracking-[0.16em] text-[#d6ae69]">
              Get In Touch
            </h2>

            <ul className="space-y-5 text-sm text-white/70">

              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-[#d6ae69]" />

                <span className="leading-7">
                  Along Ifite-Isu Junction Road,
                  Anambra State, Nigeria.
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-[#d6ae69]" />

                <a
                  href="tel:+2348146182945"
                  className="transition-colors hover:text-[#d6ae69]"
                >
                  +234 814 618 2945
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-[#d6ae69]" />

                <a
                  href="tel:+2349075062711"
                  className="transition-colors hover:text-[#d6ae69]"
                >
                  +234 8146911913
                </a>
              </li>

            </ul>
          </div>

          {/* SHOPPING */}
          <div>
            <h2 className="mb-7 text-sm font-bold uppercase tracking-[0.16em] text-[#d6ae69]">
              Shopping With Us
            </h2>

            <p className="text-sm leading-7 text-white/70">
              Find your everyday essentials and enjoy a simple, convenient
              shopping experience.
            </p>

            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-[#d6ae69]"
            >
              Start Shopping
              <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>

        {/* FOOTER BRAND MESSAGE */}
        <div className="border-t border-white/10 py-7 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#d6ae69]">
            Quality Products. Convenient Shopping. Everyday Value.
          </p>
        </div>

      </div>

      {/* COPYRIGHT BAR */}
      <div className="border-t border-white/15 bg-black/30">
        <div className="container-width flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">

          <p className="text-xs leading-6 text-white/55">
            © {new Date().getFullYear()} FAVYSGLAM FOOD MART. All rights reserved.
          </p>

          <p className="text-xs text-white/55">
            Your one-stop shop for everyday needs.
          </p>

        </div>
      </div>

    </footer>
  );
}
