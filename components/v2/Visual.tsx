import Image from "next/image";

interface VisualProps {
  src: string;
  alt: string;
  tag: string;
  small?: boolean;
  contain?: boolean;
  className?: string;
  minHeightClassName?: string;
}

export default function Visual({
  src,
  alt,
  tag,
  small = false,
  contain = false,
  className = "",
  minHeightClassName,
}: VisualProps) {
  // Large (non-small) "contain" visuals (Overview/Technology sections) size naturally
  // with the image's own aspect ratio - no fixed box, no letterbox gap.
  if (contain && !small) {
    return (
      <div className={`block overflow-hidden bg-hiss-navy ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="block h-auto w-full object-contain" />
        <span className="block bg-hiss-navy px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
          {tag}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#0d2032] ${
        minHeightClassName ?? (small ? "min-h-[192px]" : "min-h-[315px]")
      } ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 620px"
        className={contain ? "bg-[#f4f7fa] object-contain" : "object-cover"}
      />
      <span className="absolute bottom-3 left-4 bg-[#07101f]/85 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
        {tag}
      </span>
    </div>
  );
}
