import Visual from "@/components/v2/Visual";

interface ImageBandProps {
  title: string;
  description: string;
  visualSrc: string;
  tag: string;
  contain?: boolean;
}

export default function ImageBand({ title, description, visualSrc, tag, contain = false }: ImageBandProps) {
  return (
    <section className="overflow-hidden bg-hiss-navy text-white">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-stretch gap-[25px] px-[5%] sm:gap-[50px] lg:grid-cols-2">
        <div className="flex flex-col justify-center pb-[23px] pt-[35px] sm:py-[52px]">
          <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.14em] text-hiss-cyan">
            In practice
          </span>
          <h2 className="m-0 mb-[14px] text-[32px] leading-[1.2] tracking-[-0.03em]">{title}</h2>
          <p className="m-0 text-[#c6d5e0]">{description}</p>
        </div>
        <Visual
          src={visualSrc}
          alt=""
          tag={tag}
          contain={contain}
          minHeightClassName="min-h-[220px] sm:min-h-[295px]"
        />
      </div>
    </section>
  );
}
