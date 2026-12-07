import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import { LedgerlyMark } from "@/components/ui/ledgerly-hero";

export const metadata: Metadata = {
  title: "Log in — Ledgerly",
  description: "The Ledgerly client portal is coming soon.",
};

// A simple placeholder: Ledgerly is a demo site, so there is no real client portal yet.
export default function LogInPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#f8f7f3] px-6 py-16 font-(family-name:--font-onest) text-[#171717]">
      <Link href="/" aria-label="Ledgerly home" className="mb-10 flex items-center gap-2.5">
        <LedgerlyMark className="size-9" />
        <span className="text-[26px] font-medium tracking-[-0.04em]">Ledgerly</span>
      </Link>

      <div className="w-full max-w-md rounded-3xl border border-[#d9d6d0] bg-white p-8 text-center shadow-[0_20px_60px_-30px_rgba(23,23,23,0.25)] sm:p-10">
        <div className="mx-auto mb-6 grid size-14 place-items-center rounded-full bg-[#E4F4D8] text-[#3D7D1F]">
          <LockKeyhole className="size-6" strokeWidth={1.8} aria-hidden />
        </div>
        <h1 className="text-[28px] font-medium tracking-[-0.03em]">Client portal coming soon</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-[#74716c]">
          This is where Ledgerly clients will see their books, reports and messages. While we build it, book a free call
          and we&apos;ll walk you through it.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/#start"
            className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#3D7D1F] px-6 text-[16px] font-medium text-white transition-colors hover:bg-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#62BD34]"
          >
            Book a free call
            <ArrowRight className="size-4" strokeWidth={1.8} aria-hidden />
          </Link>
          <Link
            href="/"
            className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-[#d9d6d0] px-6 text-[16px] font-medium transition-colors hover:border-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#62BD34]"
          >
            <ArrowLeft className="size-4" strokeWidth={1.8} aria-hidden />
            Back to home
          </Link>
        </div>
      </div>

      <p className="mt-8 text-[13px] text-[#74716c]">Ledgerly is a demo project. No real accounts exist.</p>
    </main>
  );
}
