import Link from "next/link";
import Visual from "@/components/v2/Visual";

interface InsightItem {
  title: string;
  description: string;
  image: string;
  href: string;
  contain?: boolean;
  tag?: string;
}

export default function InsightCards({ items }: { items: InsightItem[] }) {
  return (
    <div className="mt-[30px] grid grid-cols-1 gap-6 sm:grid-cols-3">
      {items.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          className="block border border-hiss-line bg-white transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(7,16,31,0.07)]"
        >
          <Visual src={item.image} alt="" tag={item.tag ?? item.title} small contain={item.contain} />
          <div className="p-[25px]">
            <h3 className="m-0 mb-3 text-[22px] font-[650] leading-[1.2] text-hiss-ink">{item.title}</h3>
            <p className="m-0 text-hiss-muted">{item.description}</p>
            <span className="mt-4 inline-block text-[14px] font-bold text-hiss-blue">
              Explore more ↗
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
