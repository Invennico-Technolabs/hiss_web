"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface PillButtonProps {
  label: string;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  circleClassName?: string;
  iconClassName?: string;
}

export default function PillButton({
  label,
  href,
  type = "button",
  onClick,
  className = "",
  circleClassName = "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#35B9FF] text-[#061426]",
  iconClassName = "h-4 w-4 stroke-[2]",
}: PillButtonProps) {
  const containerRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const circleRef = useRef<HTMLSpanElement>(null);
  const [shifts, setShifts] = useState<{ text: number; circle: number } | null>(
    null
  );

  const handleMouseEnter = () => {
    const container = containerRef.current;
    const textEl = textRef.current;
    const circleEl = circleRef.current;
    if (!container || !textEl || !circleEl) return;

    const style = window.getComputedStyle(container);
    const pl = parseFloat(style.paddingLeft) || 0;
    const pr = parseFloat(style.paddingRight) || 0;
    const textRect = textEl.getBoundingClientRect();
    const circleRect = circleEl.getBoundingClientRect();
    const actualGap = circleRect.left - textRect.right;

    setShifts({
      text: circleRect.width + actualGap - (pl - pr),
      circle: -(textRect.width + actualGap + (pl - pr)),
    });
  };

  const handleMouseLeave = () => {
    setShifts(null);
  };

  const content = (
    <>
      <span
        ref={textRef}
        style={{
          transform: shifts ? `translateX(${shifts.text}px)` : "translateX(0px)",
        }}
        className="transition-transform duration-500 ease-in-out"
      >
        {label}
      </span>
      <span
        ref={circleRef}
        style={{
          transform: shifts
            ? `translateX(${shifts.circle}px)`
            : "translateX(0px)",
        }}
        className={`${circleClassName} transition-transform duration-500 ease-in-out`}
      >
        <ArrowUpRight
          className={`${iconClassName} transition-transform duration-500 ease-in-out ${
            shifts ? "rotate-45" : "rotate-0"
          }`}
        />
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        ref={containerRef}
        href={href}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`inline-flex items-center ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={containerRef}
      type={type}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex cursor-pointer items-center ${className}`}
    >
      {content}
    </button>
  );
}
