import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function UnderConstructionPage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-white text-[#061426]">
      <header className="mx-auto w-full max-w-[1664px] px-6 pt-6 sm:px-10 sm:pt-8 lg:px-12">
        <Link href="/" className="inline-block focus:outline-none">
          <Image
            src="/images/footer-logo.png"
            alt="HISS"
            width={318}
            height={52}
            priority
            className="h-auto w-[180px] object-contain sm:w-[240px] lg:h-[52px] lg:w-[318px]"
          />
        </Link>
      </header>

      <section className="mx-auto flex flex-1 flex-col items-center justify-center px-6 py-16 text-center sm:px-10">
        <h1
          className="bg-cover bg-center bg-clip-text text-4xl font-extrabold uppercase leading-[1.2] tracking-[0.18em] text-transparent select-none sm:text-6xl lg:text-[82px] xl:text-[96px]"
          style={{ backgroundImage: "url('/images/cta-banner.png')" }}
        >
          UNDER
          <br />
          CONSTRUCTION
        </h1>

        <p className="mt-6 text-[15px] font-medium leading-[24px] text-[#061426] sm:text-[16px]">
          We&apos;re building something meaningful. This page will be available
          soon.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex h-[46px] items-center gap-2.5 rounded-full border border-[#35B9FF] px-6 text-[15px] font-medium text-[#008FDB] transition-colors hover:bg-[#35B9FF]/10"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </section>
    </main>
  );
}
