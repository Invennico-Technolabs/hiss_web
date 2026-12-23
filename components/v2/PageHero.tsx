import Image from "next/image";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  backgroundImage?: string;
}

export default function PageHero({
  eyebrow = "HISS / Explore",
  title,
  description,
  backgroundImage,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-hiss-navy text-white">
      {backgroundImage && (
        <div className="absolute inset-y-0 right-0 w-[82%]">
          <Image src={backgroundImage} alt="" fill sizes="82vw" className="object-cover" priority />
        </div>
      )}
      {backgroundImage && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #07101f 6%, #07101fec 29%, #07101f8c 53%, #07101f18 100%)",
          }}
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-[5%] py-[88px]">
        <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.14em] text-hiss-cyan">
          {eyebrow}
        </span>
        <h1 className="m-0 mb-6 max-w-[800px] text-[clamp(38px,5vw,58px)] font-[650] leading-[1.08] tracking-[-0.028em]">
          {title}
        </h1>
        <p className="max-w-[620px] text-[20px] leading-[1.5] text-[#d7e4ed]">{description}</p>
      </div>
    </section>
  );
}
