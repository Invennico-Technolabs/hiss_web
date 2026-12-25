import type { ReactNode } from "react";

export default function LegalContent({ children }: { children: ReactNode }) {
  return (
    <section className="bg-white py-[78px]">
      <div className="mx-auto w-full max-w-[1240px] px-[5%]">
        <div className="max-w-[800px] space-y-6 text-[18px] leading-[1.7] text-hiss-ink [&_h2]:mt-[35px] [&_h2]:text-[24px] [&_h2]:font-[650] [&_h2]:leading-[1.3] [&_h2]:text-hiss-ink [&_p]:text-hiss-muted [&_li]:text-hiss-muted [&_a]:text-hiss-blue [&_a]:underline [&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_table]:text-[15px] [&_thead_tr]:border-b [&_thead_tr]:border-hiss-line [&_th]:py-2 [&_th]:pr-4 [&_th]:font-semibold [&_th]:text-hiss-ink [&_tbody_tr]:border-b [&_tbody_tr]:border-hiss-line [&_tbody_tr]:align-top [&_td]:py-3 [&_td]:pr-4 [&_td]:text-hiss-muted">
          {children}
        </div>
      </div>
    </section>
  );
}
