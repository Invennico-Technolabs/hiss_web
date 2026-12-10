import Image from "next/image";
import Header from "@/components/Header";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const capabilities = [
  {
    number: "01",
    title: "Workforce Competency Visibility",
    description:
      "Bring skills, qualifications and authorisation information into the planning process.",
  },
  {
    number: "02",
    title: "Task Competency Requirements",
    description:
      "Identify the competencies required to undertake specific operational activities.",
  },
  {
    number: "03",
    title: "Competency Impact Index",
    description:
      "Assess the competency demands and criticality associated with individual tasks.",
  },
  {
    number: "04",
    title: "Connected Resource Planning",
    description:
      "Bring workforce competency and availability information together with task requirements.",
  },
];

export default function CompetencyManagementPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header variant="light" activeItem="Products" />

      <section className="w-full bg-white px-2 pb-2 sm:px-4 sm:pb-4">
        <div className="mx-auto flex min-h-[540px] w-full max-w-[1888px] items-center rounded-[20px] border border-[#E5E7EB]/60 bg-[#F8FAFC] sm:rounded-[24px] lg:min-h-[680px]">
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-10 px-6 py-14 sm:px-10 lg:flex-row lg:gap-12 lg:px-12 lg:py-16">
            <div className="w-full lg:max-w-[680px]">
              <p className="text-[13px] font-medium uppercase leading-[22px] tracking-[0.12em] text-[#008FDB] sm:text-[14px]">
                Competency Management
              </p>
              <h1 className="mt-3 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#061426] sm:text-4xl lg:text-[46px] lg:leading-[60px]">
                The Right Competency for the Right Task.
              </h1>
              <div className="mt-4 max-w-[600px] space-y-3 text-[15px] font-normal leading-[24px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
                <p>Competency is more than holding a qualification.</p>
                <p>
                  Different operational tasks require different combinations of
                  skills, knowledge, experience and authorisations.
                </p>
                <p>
                  HISS connects workforce competency information with the
                  requirements of planned work. Our Competency Impact Index
                  introduces task demand and criticality into resource planning.
                </p>
              </div>
            </div>

            <div className="relative min-h-[320px] w-full max-w-[560px] overflow-hidden rounded-[20px] sm:min-h-[400px] lg:h-[440px] lg:w-[520px] lg:shrink-0">
              <Image
                src="/images/built-around-operation.png"
                alt="Colleagues reviewing information together on a tablet"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="border-b border-[#E9EBEF] pb-8 sm:pb-10">
            <p className="flex items-center gap-2 text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
              <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
                <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
                <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
              </span>
              Key Capabilities
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => (
              <article
                key={item.number}
                className="border-b border-[#E9EBEF] px-6 py-7 first:pl-0 sm:border-r sm:px-7 lg:border-b-0 lg:py-8 lg:last:border-r-0"
              >
                <p className="text-[26px] font-semibold leading-8 text-[#D3D6DA]">
                  {item.number}
                </p>
                <h2 className="mt-4 text-[18px] font-medium leading-[34px] tracking-[0.01em] text-[#061426] sm:text-[20px]">
                  {item.title}
                </h2>
                <p className="mt-2.5 max-w-[280px] text-[15px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Competency Management"
        heading={<>Competency Planning That Understands the Work.</>}
        body={null}
        primaryCtaLabel="Discuss Competency Management"
        primaryCtaHref="/contact-us"
      />

      <Footer />
    </div>
  );
}
