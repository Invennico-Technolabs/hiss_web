import SiteButton from "@/components/v2/SiteButton";

export default function ArticleBody({ copy }: { copy: string }) {
  return (
    <section className="bg-white py-[65px]">
      <div className="mx-auto w-full max-w-[1240px] px-[5%]">
        <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.14em] text-hiss-blue">
          Draft editorial
        </span>
        <h2 className="m-0 mb-5 text-[clamp(27px,3.6vw,43px)] font-[650] leading-[1.18] tracking-[-0.022em] text-hiss-ink">
          A HISS perspective
        </h2>
        <div className="max-w-[800px]">
          <p className="text-[18px] leading-[1.65] text-hiss-ink">{copy}</p>
          <p className="text-[18px] leading-[1.65] text-hiss-ink">
            These are proposed editorial topics for the redesigned website, not previously
            published HISS articles.
          </p>
          <div className="mt-6">
            <SiteButton href="/insights" label="Back to insights" />
          </div>
        </div>
      </div>
    </section>
  );
}
