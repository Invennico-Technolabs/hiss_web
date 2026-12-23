interface Benefit {
  title: string;
  description: string;
}

export default function BenefitsGrid({ items }: { items: Benefit[] }) {
  return (
    <div className="mt-[30px] grid grid-cols-1 gap-6 sm:grid-cols-3">
      {items.map((item) => (
        <div key={item.title} className="border-t-[3px] border-hiss-blue py-[22px]">
          <h3 className="m-0 mb-2.5 text-[22px] font-[650] leading-[1.2] text-hiss-ink">{item.title}</h3>
          <p className="m-0 text-hiss-muted">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
