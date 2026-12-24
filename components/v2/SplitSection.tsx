import type { ReactNode } from "react";

interface SplitSectionProps {
  eyebrow: string;
  title: string;
  copy: string;
  action?: ReactNode;
  visual: ReactNode;
  alt?: boolean;
  reverse?: boolean;
  leadCopy?: boolean;
  extraCopy?: string;
}

export default function SplitSection({
  eyebrow,
  title,
  copy,
  action,
  visual,
  alt = false,
  reverse = false,
  leadCopy = true,
  extraCopy,
}: SplitSectionProps) {
  return (
    <section className={`py-[65px] ${alt ? "bg-hiss-light" : "bg-white"}`}>
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-10 px-[5%] lg:grid-cols-2 lg:gap-[65px]">
        <div className={reverse ? "lg:order-2" : ""}>
          <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.14em] text-hiss-blue">
            {eyebrow}
          </span>
          <h2 className="m-0 mb-5 text-[clamp(27px,3.6vw,43px)] font-[650] leading-[1.18] tracking-[-0.022em] text-hiss-ink">
            {title}
          </h2>
          <p
            className={
              leadCopy
                ? "max-w-[780px] text-[19px] leading-[1.5] text-hiss-muted"
                : "text-hiss-muted"
            }
          >
            {copy}
          </p>
          {extraCopy && <p className="mt-4 text-hiss-muted">{extraCopy}</p>}
          {action && <div className="mt-6">{action}</div>}
        </div>
        <div className={reverse ? "lg:order-1" : ""}>{visual}</div>
      </div>
    </section>
  );
}
