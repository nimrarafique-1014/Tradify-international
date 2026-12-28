import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
      <BrandMark size={56} />
      <p className="mt-5 text-[11px] font-semibold tracking-[0.24em] text-[#5b1fa0] uppercase">
        Page Not Found
      </p>
      <h1 className="mt-2 font-[var(--font-editorial)] text-[clamp(2.4rem,5vw,4rem)] leading-tight font-medium text-[#111114]">
        404 — Lost in transit.
      </h1>
      <p className="mt-2 max-w-[420px] text-[14.5px] text-[#5e596a]">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center rounded-full bg-[#111114] px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-[#3f1a96]"
      >
        Back to Home
      </Link>
    </main>
  );
}
