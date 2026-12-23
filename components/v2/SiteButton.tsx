import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface SiteButtonProps {
  href: string;
  label: string;
  variant?: "solid" | "outline";
  className?: string;
}

export default function SiteButton({
  href,
  label,
  variant = "solid",
  className = "",
}: SiteButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-3 px-6 py-[13px] text-[14px] font-semibold transition-colors";
  const styles =
    variant === "solid"
      ? "bg-hiss-blue text-white hover:bg-[#0e4b7c]"
      : "border border-current text-white hover:bg-white/10";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {label}
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
