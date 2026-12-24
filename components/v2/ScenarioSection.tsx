type ScenarioExample = [title: string, description: string, outcome?: string];

interface ScenarioSectionProps {
  label: string;
  title: string;
  items: string[];
  examples: ScenarioExample[];
  alt?: boolean;
}

export default function ScenarioSection({ label, title, items, examples, alt = false }: ScenarioSectionProps) {
  const headLeft = label === "The challenge" ? "Operational challenge" : "HISS approach";

  return (
    <section className={`py-[65px] ${alt ? "bg-hiss-light" : "bg-white"}`}>
      <div className="mx-auto w-full max-w-[1240px] px-[5%]">
        <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.14em] text-hiss-blue">
          {label}
        </span>
        <h2 className="m-0 mb-5 text-[clamp(27px,3.6vw,43px)] font-[650] leading-[1.18] tracking-[-0.022em] text-hiss-ink">
          {title}
        </h2>

        <div className="mt-[30px] hidden grid-cols-[0.85fr_1.15fr] gap-[46px] text-[12px] font-bold uppercase tracking-[0.11em] text-hiss-blue sm:grid">
          <span>{headLeft}</span>
          <span className="pl-5">Scenario / practical application</span>
        </div>

        <div className="mt-[30px] border-t border-[#d4e0e7] sm:mt-0">
          {items.map((item, index) => {
            const example = examples[index];
            return (
              <div
                key={item}
                className="grid grid-cols-1 gap-4 border-b border-[#d4e0e7] py-[22px] sm:grid-cols-[0.85fr_1.15fr] sm:items-start sm:gap-[46px] sm:py-[27px]"
              >
                <div className="grid grid-cols-[18px_1fr] gap-[13px] text-[17px] font-semibold leading-[1.5] text-hiss-ink sm:text-[18px]">
                  <span className="text-hiss-blue">—</span>
                  <span>{item}</span>
                </div>
                <div className="border-l-2 border-[#9fc2d8] pl-5">
                  <span className="mb-[5px] block text-[11px] font-bold uppercase tracking-[0.11em] text-hiss-blue">
                    Scenario
                  </span>
                  <h3 className="m-0 mb-[5px] text-[18px] leading-[1.35] text-hiss-ink">{example[0]}</h3>
                  <p className="m-0 mb-[7px] text-[15px] leading-[1.6] text-[#455a6c]">{example[1]}</p>
                  {example[2] && (
                    <p className="m-0 font-semibold text-[#132d40]">Outcome: {example[2]}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
