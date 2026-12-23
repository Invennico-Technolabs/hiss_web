import Link from "next/link";

interface BreadcrumbProps {
  trail: { label: string; href?: string }[];
}

export default function Breadcrumb({ trail }: BreadcrumbProps) {
  return (
    <div className="border-b border-hiss-line bg-white py-[18px] text-[13px] text-[#627487]">
      <div className="mx-auto w-full max-w-[1240px] px-[5%]">
        {trail.map((item, index) => (
          <span key={item.label}>
            {index > 0 && " / "}
            {item.href ? (
              <Link href={item.href} className="hover:text-hiss-blue">
                {item.label}
              </Link>
            ) : (
              item.label
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
