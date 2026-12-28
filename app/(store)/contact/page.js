
"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  MessageCircle,
  ArrowUpRight,
  Send,
  ShoppingBag,
  Headphones,
  CheckCircle2,
  Navigation,
  Clock3,
} from "lucide-react";

const PRIMARY_PHONE = "2348146182945";
const SECONDARY_PHONE = "2349075062711";

const STORE_ADDRESS =
  "Along Ifite-Isu Junction Road, Anambra State, Nigeria.";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    subject: "Product enquiry",
    message: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const message = `
Hello FAVYSGLAM FOOD MART,

My name is ${form.name}.
My phone number is ${form.phone}.

Subject: ${form.subject}

Message:
${form.message}

I look forward to hearing from you.
    `.trim();

    const whatsappURL =
      `https://wa.me/${PRIMARY_PHONE}?text=${encodeURIComponent(message)}`;

    window.location.href = whatsappURL;
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf9f6] text-[#173f32]">

      {/* HERO WITH BACKGROUND IMAGE */}
      <section
        className="relative flex min-h-[500px] items-center bg-cover bg-center bg-no-repeat sm:min-h-[600px]"
        style={{
          backgroundImage: "url('/image8.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#102b21]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102b21]/80 via-[#102b21]/45 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
          <div className="max-w-3xl">

            <h1 className="mt-8 text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Let's make your
              <span className="mt-2 block text-[#e6c58d]">
                shopping easier.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/85 sm:text-lg">
              Have a question about our products, an order or delivery?
              We would love to hear from you. Get in touch with our team.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={`https://wa.me/${PRIMARY_PHONE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-[#d6ae69] px-7 py-4 text-sm font-bold text-[#173f32] shadow-lg transition hover:bg-[#f0d6a6] hover:shadow-xl"
              >
                <MessageCircle size={19} />
                Chat with us
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#d6ae69] via-[#f0d6a6] to-transparent" />
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 pb-5 pt-20 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a27b3f]">
              Get in touch
            </p>

            <h2 className="mt-4 max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              We're always happy to hear from you.
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-7 text-gray-500 lg:justify-self-end">
            Whether you need help finding a product, checking an order,
            arranging delivery or making an enquiry, our team is ready
            to assist you.
          </p>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section
        id="contact-details"
        className="mx-auto grid max-w-7xl gap-5 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-12"
      >

        {/* PHONE CARD */}
        <div className="group rounded-3xl border border-[#e9e5db] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7edda] text-[#a27b3f]">
            <Phone size={25} />
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-widest text-gray-400">
            Call us
          </p>

          <h3 className="mt-2 text-xl font-bold">
            Speak with our team
          </h3>

          <a
            href="tel:+2348146182945"
            className="mt-4 block text-sm font-medium text-gray-600 transition hover:text-[#a27b3f]"
          >
            +234 814 618 2945
          </a>

          <a
            href="tel:+23481469 11913"
            className="mt-2 block text-sm font-medium text-gray-600 transition hover:text-[#a27b3f]"
          >
            +234 81469 11913
          </a>

          <a
            href="tel:+2348146182945"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#a27b3f]"
          >
            Call now <ArrowUpRight size={17} />
          </a>
        </div>

        {/* WHATSAPP CARD */}
        <div className="group rounded-3xl border border-[#e9e5db] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7edda] text-[#a27b3f]">
            <MessageCircle size={25} />
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-widest text-gray-400">
            WhatsApp
          </p>

          <h3 className="mt-2 text-xl font-bold">
            Chat with us directly
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Send us a message about products, orders and enquiries.
          </p>

          <a
            href={`https://wa.me/${PRIMARY_PHONE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#a27b3f]"
          >
            Start a conversation <ArrowUpRight size={17} />
          </a>
        </div>

        {/* LOCATION CARD */}
        <div className="group rounded-3xl border border-[#e9e5db] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:col-span-2 lg:col-span-1">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7edda] text-[#a27b3f]">
            <MapPin size={25} />
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-widest text-gray-400">
            Visit our store
          </p>

          <h3 className="mt-2 text-xl font-bold">
            Find us in Anambra
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            {STORE_ADDRESS}
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Ifite-Isu+Junction+Road+Anambra+State+Nigeria"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#a27b3f]"
          >
            Get directions <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      {/* CONTACT FORM AND SUPPORT INFORMATION */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12">
        <div className="grid overflow-hidden rounded-[2rem] border border-[#e9e5db] bg-white shadow-sm lg:grid-cols-[0.85fr_1.15fr]">

          {/* SUPPORT PANEL */}
          <div className="relative overflow-hidden bg-[#173f32] p-8 text-white sm:p-12">
            <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d6ae69] text-[#173f32]">
                <Headphones size={26} />
              </div>

              <p className="mt-9 text-xs font-bold uppercase tracking-[0.2em] text-[#d6ae69]">
                Customer support
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                How can we help you today?
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/70">
                Your shopping experience matters to us. Tell us what
                you need and we'll be happy to assist.
              </p>

              <div className="mt-12 space-y-7">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#d6ae69]">
                    <ShoppingBag size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold">Product enquiries</h3>
                    <p className="mt-1 text-sm leading-6 text-white/60">
                      Ask about products and availability.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#d6ae69]">
                    <Send size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold">Orders and delivery</h3>
                    <p className="mt-1 text-sm leading-6 text-white/60">
                      Contact us about your shopping order.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#d6ae69]">
                    <CheckCircle2 size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold">General assistance</h3>
                    <p className="mt-1 text-sm leading-6 text-white/60">
                      We're ready to help with your questions.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-14 border-t border-white/15 pt-7">
                <p className="text-xs uppercase tracking-widest text-white/45">
                  FAVYSGLAM FOOD MART
                </p>

                <p className="mt-2 text-sm font-medium text-[#d6ae69]">
                  Your one-stop shop for everyday needs.
                </p>
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="p-7 sm:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a27b3f]">
              Send us a message
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight">
              Let's talk.
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              Complete the form below. Your message will be prepared
              for you to send through WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-9 space-y-6">

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your full name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#e7e5df] bg-[#faf9f6] px-4 py-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#c49a55] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-2 block text-sm font-semibold"
                >
                  Phone number
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  required
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full rounded-xl border border-[#e7e5df] bg-[#faf9f6] px-4 py-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#c49a55] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-semibold"
                >
                  What is your enquiry about?
                </label>

                <select
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#e7e5df] bg-[#faf9f6] px-4 py-4 text-sm outline-none transition focus:border-[#c49a55] focus:bg-white"
                >
                  <option>Product enquiry</option>
                  <option>Order enquiry</option>
                  <option>Home delivery</option>
                  <option>Store pickup</option>
                  <option>General enquiry</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  className="w-full resize-y rounded-xl border border-[#e7e5df] bg-[#faf9f6] px-4 py-4 text-sm leading-6 outline-none transition placeholder:text-gray-400 focus:border-[#c49a55] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#d6ae69] px-6 py-4 text-sm font-bold text-[#173f32] shadow-sm transition hover:bg-[#edce98] hover:shadow-md"
              >
                Send message
                <ArrowUpRight size={18} />
              </button>

              <p className="text-center text-xs leading-6 text-gray-400">
                WhatsApp will open with your message ready to send.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* GOOGLE MAPS SECTION */}
      <section className="border-t border-[#e9e5db] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="mb-9 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a27b3f]">
                Our location
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Come and visit us.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500">
                Find the Ifite-Isu Junction Road area in Anambra State
                and plan your visit to our store.
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Ifite-Isu+Junction+Road+Anambra+State+Nigeria"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[#d6ae69] px-6 py-3 text-sm font-bold text-[#173f32] transition hover:bg-[#edce98]"
            >
              <Navigation size={17} />
              Open Google Maps
            </a>
          </div>

          <div className="overflow-hidden rounded-[1.75rem] border border-[#e9e5db] bg-[#f4f2ec]">
            <iframe
              title="Map showing the Ifite-Isu Junction Road area in Anambra State"
              src="https://maps.google.com/maps?q=Ifite-Isu%20Junction%20Road%2C%20Anambra%20State%2C%20Nigeria&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="mt-5 flex items-start gap-3">
            <MapPin className="mt-1 shrink-0 text-[#b38a49]" size={20} />

            <div>
              <p className="text-sm font-bold">FAVYSGLAM FOOD MART</p>
              <p className="mt-1 text-sm leading-6 text-gray-500">
                {STORE_ADDRESS}
              </p>
              <p className="mt-1 text-xs text-gray-400">
                The map shows the general area, not a verified exact shop pin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CONTACT STRIP */}
      <section className="border-t border-[#e9e5db] bg-[#faf9f6]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a27b3f]">
              FAVYSGLAM FOOD MART
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              We're just a message away.
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Your everyday shopping matters to us.
            </p>
          </div>

          <a
            href={`https://wa.me/${PRIMARY_PHONE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center justify-center gap-3 rounded-full bg-[#d6ae69] px-7 py-4 text-sm font-bold text-[#173f32] transition hover:bg-[#edce98]"
          >
            <MessageCircle size={19} />
            Contact us on WhatsApp
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

    </main>
  );
}
