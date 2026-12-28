
import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-6">
      <div className="max-w-md text-center">
        <p className="text-sm font-bold tracking-[0.3em] text-[#a27b3e]">
          FAVYS-GLAM MART
        </p>

        <h1 className="mt-6 text-8xl font-black text-[#173f32]">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-bold text-[#173f32]">
          Page not found
        </h2>

        <p className="mt-3 text-sm leading-7 text-gray-500">
          Sorry, the page you are looking for does not exist or may have been moved.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#173f32] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#245743]"
        >
          <Home size={18} />
          Back to homepage
        </Link>
      </div>
    </main>
  );
}
