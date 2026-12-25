import Image from "next/image";
import Link from "next/link";
import { CONSULTANCY_CARDS } from "@/components/ConsultancyServicesGrid";

export default function ServicesSection() {
  return (
    <section id="services" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1664px] px-6 sm:px-10 lg:px-12">
        <div className="flex items-center gap-2.5">
          <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
            <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
          </span>
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#111827]">
            Consultancy &amp; Services
          </span>
        </div>

        <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[48px] lg:leading-[70px]">
          Experience Beyond Software.
          <br />
          Practical <span className="text-[#008FDB]">Expertise</span>.
          Meaningful <span className="text-[#008FDB]">Improvement</span>.
        </h2>

        <p className="mt-4 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
          <span className="block 2xl:whitespace-nowrap">
            Our expertise extends beyond technology development. HISS provides
            specialist consultancy services combining operational experience,
            technical knowledge and an understanding of complex, safety-critical
            environments.
          </span>
          <span className="block 2xl:whitespace-nowrap">
            We work with organisations to improve processes, strengthen
            management systems, optimise performance and develop practical
            solutions to operational challenges.
          </span>
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CONSULTANCY_CARDS.map((card) => (
            <article
              key={card.id}
              className="flex flex-col rounded-[20px] bg-[#F5F6F7] p-7 sm:p-8"
            >
              <Image
                src={card.icon}
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />

              <h3 className="mt-6 text-[20px] font-medium leading-[32px] tracking-[0.01em] text-black sm:text-[22px] sm:leading-[34px]">
                {card.title}
              </h3>

              <p className="mt-2.5 text-[15px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
                {card.summary}..
                <Link
                  href={`/services#${card.id}`}
                  className="font-semibold text-[#008FDB] underline-offset-4 hover:underline"
                >
                  more<span className="sr-only"> about {card.title}</span>
                </Link>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
