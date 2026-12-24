interface ServiceScenario {
  left: string;
  codes: string[];
  title: string;
  description: string;
}

export default function ServiceScenarioTable({ items }: { items: ServiceScenario[] }) {
  return (
    <div className="mt-[30px]">
      <div className="hidden grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] gap-12 text-[12px] font-bold uppercase tracking-[0.11em] text-hiss-blue sm:grid">
        <span>Service</span>
        <span className="pl-5">Practical application</span>
      </div>

      <div className="mt-[30px] border-t border-[#d4e0e7] sm:mt-0">
        {items.map((item, index) => (
          <div
            key={item.title}
            className="grid grid-cols-1 items-center gap-[18px] border-b border-[#d4e0e7] py-6 sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] sm:gap-12 sm:py-[30px]"
          >
            <div className="min-w-0 py-1">
              <div
                className={`font-bold leading-[1.25] tracking-[-0.03em] text-hiss-navy ${
                  index === 0
                    ? "text-[25px] sm:text-[clamp(34px,4vw,48px)] sm:tracking-[-0.045em]"
                    : "text-[25px] sm:text-[clamp(20px,2.35vw,32px)]"
                }`}
              >
                {item.left}
              </div>
              {item.codes.length > 0 && (
                <div className="mt-[9px] flex flex-wrap gap-x-[15px] gap-y-2 text-[16px] font-bold leading-[1.4] text-hiss-muted sm:gap-x-[18px]">
                  {item.codes.map((code) => (
                    <span key={code}>{code}</span>
                  ))}
                </div>
              )}
            </div>
            <div className="border-l-2 border-[#9fc2d8] pl-5">
              <h3 className="m-0 mb-2 text-[20px] text-hiss-ink">{item.title}</h3>
              <p className="m-0 text-[16px] leading-[1.65] text-hiss-muted">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
