
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBasket,
  Heart,
  Truck,
  Store,
  ShieldCheck,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const PRIMARY_PHONE = "2348146182945";

const values = [
  {
    icon: ShoppingBasket,
    title: "Everyday Essentials",
    description:
      "Find provisions, foodstuffs and household essentials for your everyday shopping needs.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description:
      "We believe shopping should feel simple, convenient and welcoming from start to finish.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Focus",
    description:
      "We aim to make everyday shopping easier by helping customers find the products they need.",
  },
];

const services = [
  {
    icon: Store,
    title: "Convenient Store Shopping",
    description:
      "Explore a selection of everyday provisions and household essentials.",
  },
  {
    icon: Truck,
    title: "Home Delivery",
    description:
      "Enjoy the convenience of having your shopping delivered to your doorstep.",
  },
  {
    icon: ShoppingBasket,
    title: "Store Pickup",
    description:
      "Shop online and arrange to collect your order from the store.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#faf9f6] text-[#173f32]">
      {/* HERO */}
      <section className="relative flex min-h-[540px] items-center overflow-hidden bg-[#173f32] px-5 py-24 sm:px-8 lg:min-h-[620px] lg:px-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(214,174,105,0.22),transparent_35%),linear-gradient(120deg,#102e25,#173f32_60%,#214d3d)]" />

        <div className="absolute -right-20 top-10 h-72 w-72 rounded-full border border-[#d6ae69]/20 sm:h-[450px] sm:w-[450px]" />
        <div className="absolute -right-8 top-24 h-56 w-56 rounded-full border border-[#d6ae69]/20 sm:h-[350px] sm:w-[350px]" />

        <div className="relative mx-auto w-full max-w-7xl">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d6ae69]/40 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#e8c88f]">
              <Sparkles size={14} />
              Get to know us
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Everyday shopping,
              <span className="block font-light italic text-[#d6ae69]">
                made better.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              Welcome to FAVYSGLAM FOOD MART, your destination for provisions,
              foodstuffs and everyday household essentials. We are here to make
              your shopping experience more convenient and accessible.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 rounded-full bg-[#d6ae69] px-7 py-4 text-sm font-bold text-[#173f32] transition hover:bg-[#e7c58d]"
              >
                Explore our store
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#173f32]"
              >
                Contact us
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#b58a4d]">
              Who we are
            </p>

            <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              More than a place to shop.
              <span className="text-[#b58a4d]"> A simpler way to shop.</span>
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-8 text-[#66736c]">
              <p>
                At FAVYSGLAM FOOD MART, we understand that the little things
                matter. From the provisions in your kitchen to the essentials
                your household needs, everyday shopping should be convenient
                and straightforward.
              </p>

              <p>
                That is why we bring everyday shopping needs together in one
                place, giving customers an easy way to explore products and
                choose how they would like to shop.
              </p>

              <p>
                Whether you prefer visiting the store, arranging a pickup or
                having your shopping delivered, we want to make the experience
                as convenient as possible.
              </p>
            </div>

            <Link
              href="/shop"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#b58a4d] pb-2 text-sm font-bold text-[#173f32] transition hover:gap-5"
            >
              Discover our products
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative">
            <div className="relative min-h-[390px] overflow-hidden rounded-[28px] bg-[#e9e5da] p-7 sm:min-h-[470px] sm:p-10">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#173f32]/10" />
              <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full border border-[#173f32]/10" />

              <div className="relative flex h-full min-h-[335px] flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#a27b43]">
                    FAVYSGLAM FOOD MART
                  </span>

                  <h3 className="mt-8 max-w-sm text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                    Everything you need,
                    <span className="block font-light italic text-[#a27b43]">
                      in one place.
                    </span>
                  </h3>
                </div>

                <div className="mt-12 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#173f32]/70">
                      Your one-stop shop
                    </p>
                    <p className="mt-1 text-lg font-semibold">
                      For everyday needs.
                    </p>
                  </div>

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#173f32] text-[#d6ae69]">
                    <ShoppingBasket size={30} strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 right-5 rounded-2xl bg-[#173f32] px-6 py-4 text-white shadow-xl sm:-right-5">
              <p className="text-xs uppercase tracking-widest text-[#d6ae69]">
                Our promise
              </p>
              <p className="mt-1 text-sm font-semibold">
                Shopping made convenient.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="bg-white px-5 py-24 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b58a4d]">
              What matters to us
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              The values behind our store.
            </h2>

            <p className="mt-5 leading-8 text-[#748078]">
              We want every customer to enjoy a shopping experience that is
              convenient, welcoming and focused on everyday needs.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group border border-[#e9e8e1] bg-[#faf9f6] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#d6ae69] sm:p-10"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#173f32] text-[#d6ae69]">
                      <Icon size={25} strokeWidth={1.6} />
                    </div>

                    <span className="text-sm font-semibold text-[#c2b9a9]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-9 text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#748078]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SHOPPING EXPERIENCE */}
      <section className="px-5 py-24 sm:px-8 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b58a4d]">
                How we serve you
              </p>

              <h2 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
                Shopping that works around you.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#748078]">
              Choose the shopping option that fits your day and enjoy a more
              convenient way to get your essentials.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {services.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="border-t-2 border-[#d6ae69] bg-white p-8 shadow-[0_12px_45px_rgba(23,63,50,0.04)] sm:p-9"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="text-[#a27b43]"
                  />

                  <h3 className="mt-7 text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#748078]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-[#eeeae0] px-5 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-start gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#173f32] text-[#d6ae69]">
              <MapPin size={25} />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a27b43]">
                Find us
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                Visit FAVYSGLAM FOOD MART
              </h2>

              <p className="mt-2 text-sm leading-7 text-[#68736c]">
                Along Ifite-Isu Junction Road, Anambra State, Nigeria.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#173f32] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#245744]"
          >
            Get in touch
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#173f32] px-5 py-24 text-center sm:px-8">
        <div className="absolute -left-20 -top-28 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-36 -right-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d6ae69]">
            Your everyday shopping destination
          </p>

          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
            Ready to make shopping
            <span className="block font-light italic text-[#d6ae69]">
              more convenient?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/70 sm:text-base">
            Explore our products and discover a convenient way to shop for
            your everyday essentials.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-3 rounded-full bg-[#d6ae69] px-8 py-4 text-sm font-bold text-[#173f32] transition hover:bg-[#e7c58d]"
            >
              Start shopping
              <ArrowRight size={18} />
            </Link>

            <a
              href={`https://wa.me/${PRIMARY_PHONE}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-white/40 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#173f32]"
            >
              <MessageCircle size={18} />
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
