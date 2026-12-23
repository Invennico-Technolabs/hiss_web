import Image from "next/image";

interface VisualProps {
  src: string;
  alt: string;
  tag: string;
  small?: boolean;
  contain?: boolean;
  className?: string;
}

export default function Visual({
  src,
  alt,
  tag,
  small = false,
  contain = false,
  className = "",
}: VisualProps) {
  return (
    <div
      className={`relative overflow-hidden bg-[#0d2032] ${
        small ? "min-h-[192px]" : "min-h-[315px]"
      } ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 620px"
        className={contain ? "object-contain" : "object-cover"}
      />
      <span className="absolute bottom-3 left-4 bg-[#07101f]/85 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
        {tag}
      </span>
    </div>
  );
}
