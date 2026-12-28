"use client";

import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
      <BrandMark size={56} />
      <h1 className="mt-5 text-[clamp(1.8rem,4vw,2.6rem)] font-bold tracking-[-0.03em] text-[#111114]">
        Something went wrong
      </h1>
      <p className="mt-2 max-w-[420px] text-[14.5px] text-[#5e596a]">
        Please try refreshing the page or return to the homepage.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-full bg-[#111114] px-6 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#3f1a96]"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-full border border-black/15 px-6 py-2.5 text-[14px] font-semibold text-[#111114] transition hover:border-black/35"
        >
          Go Home
        </Link>
      </div>
    </main>
  );
}
