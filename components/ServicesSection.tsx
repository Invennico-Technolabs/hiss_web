import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface ServiceCard {
  title: string;
  description: string;
  imageSrc: string;
}

const SERVICE_CARDS: ServiceCard[] = [
  {
    title: "Operational Excellence",
    description: "Improving processes, efficiency and operational performance.",
    imageSrc: "/images/operational.svg",
  },
  {
    title: "Asset & Maintenance Management",
    description:
      "Supporting maintenance strategies, asset performance and lifecycle planning.",
    imageSrc: "/images/asset.svg",
  },
  {
    title: "Safety, Quality & Management Systems",
    description:
      "Management systems, audits, operational assurance and continual improvement.",
    imageSrc: "/images/safety.svg",
  },
  {
    title: "Digital Transformation & Data Strategy",
    description:
      "Helping organisations improve processes, connect information and make better use of technology.",
    imageSrc: "/images/digital.svg",
  },
];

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

        <div className="mt-10 grid grid-cols-1 gap-4 lg:min-h-[584px] lg:grid-cols-3">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
            {SERVICE_CARDS.map((card) => (
              <article
                key={card.title}
                className="flex min-h-[250px] flex-col justify-between rounded-[20px] bg-[#F5F6F7] p-7 sm:p-8 lg:h-[284px]"
              >
                <div>
                  <Image
                    src={card.imageSrc}
                    alt=""
                    width={64}
                    height={64}
                    className="h-16 w-16 object-contain"
                  />
                </div>

                <div className="mt-6">
                  <h3 className="text-[22px] font-medium leading-[32px] tracking-[0.01em] text-black sm:text-[24px] sm:leading-[38px]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] font-normal leading-[24px] tracking-[0.01em] text-[#656C75]">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <article className="flex min-h-[320px] flex-col justify-between rounded-[20px] bg-[#061426] p-7 text-white sm:p-8 lg:h-[584px]">
            <div>
              <CheckCircle2 className="h-16 w-16 stroke-[1.35] text-[#008FDB]" />
              <h3 className="mt-8 text-[22px] font-medium leading-[32px] tracking-[0.01em] text-white sm:text-[24px]">
                Collaborative problem-solving
              </h3>
              <p className="mt-3 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-white/75">
                The best answers are built alongside the people who understand
                the challenge.
              </p>
            </div>

            <Link
              href="/services"
              className="mt-10 inline-flex w-fit items-center gap-2.5 text-[16px] font-medium leading-[24px] tracking-[0.01em] text-[#008FDB] transition-opacity hover:opacity-80"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
