import type { ReactNode } from "react";

export default function LegalContent({ children }: { children: ReactNode }) {
  return (
    <section className="bg-white py-[78px]">
      <div className="mx-auto w-full max-w-[1240px] px-[5%]">
        <div className="max-w-[800px] space-y-6 text-[18px] leading-[1.7] text-hiss-ink [&_h2]:mt-[35px] [&_h2]:text-[24px] [&_h2]:font-[650] [&_h2]:leading-[1.3] [&_h2]:text-hiss-ink [&_p]:text-hiss-muted [&_li]:text-hiss-muted [&_a]:text-hiss-blue [&_a]:underline">
          {children}
        </div>
      </div>
    </section>
  );
}
