import Visual from "@/components/v2/Visual";

interface ImageTrioItem {
  src: string;
  caption: string;
}

export default function ImageTrio({ items }: { items: ImageTrioItem[] }) {
  return (
    <div className="mt-[30px] grid grid-cols-1 gap-[18px] sm:grid-cols-3">
      {items.map((item) => (
        <figure key={item.caption} className="m-0">
          <Visual src={item.src} alt="" tag={item.caption} small contain minHeightClassName="min-h-[210px]" />
          <figcaption className="mt-[9px] text-[14px] font-bold text-hiss-ink">{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
