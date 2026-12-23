import type { ReactNode } from "react";

interface ContentSectionProps {
  eyebrow: string;
  title: string;
  children: ReactNode;
  alt?: boolean;
}

export default function ContentSection({
  eyebrow,
  title,
  children,
  alt = false,
}: ContentSectionProps) {
  return (
    <section className={`py-[65px] ${alt ? "bg-hiss-light" : "bg-white"}`}>
      <div className="mx-auto w-full max-w-[1240px] px-[5%]">
        <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.14em] text-hiss-blue">
          {eyebrow}
        </span>
        <h2 className="m-0 mb-5 text-[clamp(27px,3.6vw,43px)] font-[650] leading-[1.18] tracking-[-0.022em] text-hiss-ink">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
