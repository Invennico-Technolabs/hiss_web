import Visual from "@/components/v2/Visual";
import TechBulletList from "@/components/v2/TechBulletList";

interface TechSplitSectionProps {
  visualSrc: string;
  tag: string;
  items: { title: string; description: string }[];
}

export default function TechSplitSection({ visualSrc, tag, items }: TechSplitSectionProps) {
  return (
    <section className="bg-hiss-light py-[65px]">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-10 px-[5%] lg:grid-cols-2 lg:gap-[65px]">
        <div>
          <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.14em] text-hiss-blue">
            Our technology
          </span>
          <h2 className="m-0 mb-5 text-[clamp(27px,3.6vw,43px)] font-[650] leading-[1.18] tracking-[-0.022em] text-hiss-ink">
            Engineered around your operations
          </h2>
          <TechBulletList items={items} />
        </div>
        <Visual src={visualSrc} alt="" tag={tag} contain />
      </div>
    </section>
  );
}
