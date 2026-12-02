import { Brain, ChevronRight, Truck } from "lucide-react";

function AnalyzeBarsIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-8 w-8 text-[#008FDB]"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="17"
        width="5"
        height="10"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="13.5"
        y="11"
        width="5"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="23"
        y="5"
        width="5"
        height="22"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function StepConnector() {
  return (
    <div
      className="relative hidden shrink-0 items-center justify-center lg:flex lg:h-[96px] lg:w-16"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 96"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 16 C28 16, 20 48, 32 48 C44 48, 36 80, 64 80"
          stroke="#D1D5DB"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
      </svg>
      <span className="absolute flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#4B5563] shadow-xs">
        <ChevronRight className="h-3.5 w-3.5" />
      </span>
    </div>
  );
}

export default function ProcessSection() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1664px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col items-stretch gap-5 lg:min-h-[383px] lg:flex-row lg:items-start lg:gap-0">
          {/* Step 1: Understand */}
          <article className="flex-1 rounded-[20px] bg-[#F5F6F7] p-7 sm:p-8">
            <Brain className="h-8 w-8 stroke-[1.6] text-[#008FDB]" />
            <h3 className="mt-5 text-[22px] font-medium leading-[32px] tracking-[0.01em] text-[#061426] sm:text-[24px] sm:leading-[34px]">
              Understand
            </h3>
            <p className="mt-3 text-[15px] font-normal leading-[24px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
              We start by understanding your business, operational challenges,
              assets and the people behind your processes.
            </p>
          </article>

          <div className="lg:mt-20">
            <StepConnector />
          </div>

          {/* Step 2: Analyze */}
          <article className="flex-1 rounded-[20px] bg-[#F5F6F7] p-7 sm:p-8 lg:mt-16">
            <AnalyzeBarsIcon />
            <h3 className="mt-5 text-[22px] font-medium leading-[32px] tracking-[0.01em] text-[#061426] sm:text-[24px] sm:leading-[34px]">
              Analyze
            </h3>
            <p className="mt-3 text-[15px] font-normal leading-[24px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
              We connect relevant data, processes and systems to uncover
              meaningful insights and opportunities for improvement.
            </p>
          </article>

          <div className="lg:mt-36">
            <StepConnector />
          </div>

          {/* Step 3: Deliver */}
          <article className="flex-1 rounded-[20px] bg-[#F5F6F7] p-7 sm:p-8 lg:mt-32">
            <Truck className="h-8 w-8 stroke-[1.6] text-[#008FDB]" />
            <h3 className="mt-5 text-[22px] font-medium leading-[32px] tracking-[0.01em] text-[#061426] sm:text-[24px] sm:leading-[34px]">
              Deliver
            </h3>
            <p className="mt-3 text-[15px] font-normal leading-[24px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
              We turn understanding and analysis into practical technology
              solutions that support clearer decisions and better operations.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
