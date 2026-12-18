import Link from "next/link";
import { MapPin } from "lucide-react";

const LINKEDIN_URL = "https://www.linkedin.com/company/147032770";

export default function ContactSection() {
  return (
    <section className="flex w-full flex-1 flex-col items-center px-6 pb-20 pt-16 text-center sm:px-10 sm:pt-24 lg:pb-28 lg:pt-[18vh]">
      <div className="flex items-center gap-2.5">
        <span className="relative mr-1 h-[10px] w-[46px] shrink-0" aria-hidden="true">
          <span className="absolute left-0 top-1/2 h-[10px] w-[10px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
          <span className="absolute left-[10px] top-1/2 h-px w-[36px] -translate-y-1/2 bg-[#008FDB]" />
        </span>
        <span className="text-[14px] font-[450] uppercase leading-[26px] tracking-[0.12em] text-[#061426] sm:text-[16px]">
          Get in touch
        </span>
      </div>

      <h1 className="mt-6 text-[28px] font-[450] leading-[1.35] tracking-[0.01em] text-[#061426] sm:text-4xl sm:leading-[1.45] lg:text-[42px] lg:leading-[64px]">
        Have an <span className="text-[#008FDB]">operational challenge</span>,{" "}
        <br className="hidden sm:block" />a{" "}
        <span className="text-[#008FDB]">software requirement</span> or an{" "}
        <span className="text-[#008FDB]">idea</span> worth exploring?
      </h1>

      <p className="mt-6 text-[16px] font-normal leading-[28px] tracking-[0.01em] text-[#061426] sm:text-[20px]">
        Email us and we will get back to you.
      </p>

      <a
        href="mailto:enquiries@hisstech.co"
        className="mt-9 text-[20px] font-[450] leading-[32px] tracking-[0.01em] text-[#008FDB] underline-offset-4 hover:underline sm:text-[24px]"
      >
        enquiries@hisstech.co
      </a>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[16px] font-[450] leading-[26px] tracking-[0.01em] text-[#061426]">
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 transition-colors hover:text-[#008FDB]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M3.2 8.6h4v12.2h-4V8.6ZM5.2 2.8a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6ZM9.7 8.6h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6.1v6.4h-4v-5.7c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3v5.8h-4V8.6h-.4Z" />
          </svg>
          <span>LinkedIn</span>
        </a>

        <span className="h-1 w-1 rounded-full bg-[#CBD5E1]" aria-hidden="true" />

        <span className="inline-flex items-center gap-2.5">
          <MapPin className="h-5 w-5 stroke-2" aria-hidden="true" />
          <span>Leeds, UK</span>
        </span>
      </div>

      <p className="mt-9 text-[14px] font-normal leading-[24px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
        We handle your information in accordance with our{" "}
        <Link
          href="/privacy-policy"
          className="text-[#008FDB] underline-offset-4 hover:underline"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </section>
  );
}
