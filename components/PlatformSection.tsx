"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  Brain,
  Briefcase,
  Gauge,
  Network,
  Rocket,
  Settings,
  Truck,
  type LucideIcon,
} from "lucide-react";

interface PlatformModule {
  id: string;
  title: string;
  badge: string;
  comingSoon?: boolean;
  fillHex: string;
  innerStrokeHex?: string;
  textColor: string;
  iconColor: string;
  badgeClass: string;
  icon: LucideIcon;
  summary: string;
  col: number;
  href?: string;
}

const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: "network-planning",
    title: "Network Planning",
    badge: "COMING SOON",
    comingSoon: true,
    fillHex: "#F7F7F8",
    textColor: "text-[#061426]",
    iconColor: "text-[#008FDB]",
    badgeClass: "bg-[#656C75] text-white",
    icon: Network,
    summary:
      "Coordinate multi-site and corridor-wide operations with unified network visibility and resource balancing.",
    col: 1,
  },
  {
    id: "fleet-planning",
    title: "Fleet Planning",
    badge: "COMING SOON",
    comingSoon: true,
    fillHex: "#F7F7F8",
    textColor: "text-[#061426]",
    iconColor: "text-[#008FDB]",
    badgeClass: "bg-[#656C75] text-white",
    icon: Truck,
    summary:
      "Align vehicle availability, operator qualifications, and route schedules within one connected plan.",
    col: 2,
  },
  {
    id: "maintenance-planning",
    title: "Maintenance Planning",
    badge: "COMING SOON",
    comingSoon: true,
    fillHex: "#F7F7F8",
    textColor: "text-[#061426]",
    iconColor: "text-[#008FDB]",
    badgeClass: "bg-[#656C75] text-white",
    icon: Settings,
    summary:
      "Schedule preventive and corrective maintenance alongside live workforce and asset constraints.",
    col: 2,
  },
  {
    id: "fatigue-management",
    title: "Fatigue Management",
    badge: "Explore More",
    fillHex: "#12B76A",
    innerStrokeHex: "#061426",
    textColor: "text-white",
    iconColor: "text-white",
    badgeClass: "bg-[#061426] text-white",
    icon: Rocket,
    summary:
      "Embed fatigue risk scoring, rest rules, and shift-pattern limits directly into rostering decisions.",
    col: 3,
    href: "/fatigue-page",
  },
  {
    id: "intelligent-planning",
    title: "Intelligent Planning",
    badge: "Resource & Shift Planning",
    fillHex: "#008FDB",
    innerStrokeHex: "#061426",
    textColor: "text-white",
    iconColor: "text-white",
    badgeClass: "bg-[#061426] text-white",
    icon: Brain,
    summary:
      "Bring workforce availability, competencies, fatigue intelligence, and task demands into one connected planning core.",
    col: 3,
  },
  {
    id: "shift-reporting",
    title: "Shift Reporting",
    badge: "Explore More",
    fillHex: "#061426",
    innerStrokeHex: "#008FDB",
    textColor: "text-white",
    iconColor: "text-white",
    badgeClass: "bg-white text-[#061426]",
    icon: Network,
    summary:
      "Capture real-time shift handovers, exceptions, and operational logs to close the loop with planning.",
    col: 3,
  },
  {
    id: "competency-management",
    title: "Competency Management",
    badge: "Explore More",
    fillHex: "#7554CE",
    innerStrokeHex: "#061426",
    textColor: "text-white",
    iconColor: "text-white",
    badgeClass: "bg-[#061426] text-white",
    icon: Gauge,
    summary:
      "Track certifications, licences, and role-specific competencies to ensure only qualified people are assigned.",
    col: 4,
  },
  {
    id: "performance",
    title: "Performance",
    badge: "Explore More",
    fillHex: "#D3C23F",
    innerStrokeHex: "#061426",
    textColor: "text-[#061426]",
    iconColor: "text-[#061426]",
    badgeClass: "bg-[#061426] text-white",
    icon: Activity,
    summary:
      "Monitor plan adherence, utilisation, and operational KPIs across teams, shifts, and worksites.",
    col: 4,
  },
  {
    id: "worksite-planning",
    title: "Worksite Planning",
    badge: "COMING SOON",
    comingSoon: true,
    fillHex: "#F7F7F8",
    textColor: "text-[#061426]",
    iconColor: "text-[#008FDB]",
    badgeClass: "bg-[#656C75] text-white",
    icon: Briefcase,
    summary:
      "Manage site access, possession windows, and local task coordination across complex worksites.",
    col: 5,
  },
];

function buildRoundedHexPath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  cornerRatio = 0.14
) {
  const vertices = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i;
    return {
      x: cx + rx * Math.cos(angle),
      y: cy + ry * Math.sin(angle),
    };
  });

  const parts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const prev = vertices[(i + 5) % 6];
    const curr = vertices[i];
    const next = vertices[(i + 1) % 6];

    const startX = curr.x + (prev.x - curr.x) * cornerRatio;
    const startY = curr.y + (prev.y - curr.y) * cornerRatio;
    const endX = curr.x + (next.x - curr.x) * cornerRatio;
    const endY = curr.y + (next.y - curr.y) * cornerRatio;

    parts.push(i === 0 ? `M ${startX.toFixed(2)} ${startY.toFixed(2)}` : `L ${startX.toFixed(2)} ${startY.toFixed(2)}`);
    parts.push(`Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${endX.toFixed(2)} ${endY.toFixed(2)}`);
  }
  parts.push("Z");
  return parts.join(" ");
}

const OUTER_HEX_PATH = buildRoundedHexPath(154.865, 143.435, 154.865, 143.435, 0.14);
const INNER_HEX_PATH = buildRoundedHexPath(154.865, 143.435, 146.865, 135.435, 0.14);

function RoundedHexagonBg({
  fillHex,
  innerStrokeHex,
}: {
  fillHex: string;
  innerStrokeHex?: string;
}) {
  // 309.73 x 286.87 rounded-corner flat-top hexagon with optional inner border
  return (
    <svg
      viewBox="0 0 309.73 286.87"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d={OUTER_HEX_PATH} fill={fillHex} />
      {innerStrokeHex && (
        <path d={INNER_HEX_PATH} stroke={innerStrokeHex} strokeWidth="1" />
      )}
    </svg>
  );
}

function ModuleHexagon({
  mod,
  isSelected,
  onSelect,
}: {
  mod: PlatformModule;
  isSelected: boolean;
  onSelect: (id: string) => void;
}) {
  const Icon = mod.icon;

  return (
    <button
      type="button"
      onClick={() => onSelect(mod.id)}
      className={`group relative flex h-[286.87px] w-[309.73px] shrink-0 flex-col items-center justify-center px-8 text-center transition-all duration-200 hover:-translate-y-1 hover:drop-shadow-[0_22px_38px_rgba(6,20,38,0.18)] focus:outline-none ${
        isSelected
          ? "scale-[1.03] drop-shadow-[0_22px_38px_rgba(6,20,38,0.18)]"
          : "drop-shadow-[0_14px_28px_rgba(6,20,38,0.12)]"
      }`}
      aria-pressed={isSelected}
    >
      <RoundedHexagonBg
        fillHex={mod.fillHex}
        innerStrokeHex={mod.innerStrokeHex}
      />

      <span className="relative z-10 flex flex-col items-center">
        <Icon className={`h-[44px] w-[44px] stroke-[1.5] ${mod.iconColor}`} />
        <span
          className={`mt-4 text-center text-[20px] font-medium leading-none tracking-[0.02em] ${mod.textColor}`}
        >
          {mod.title}
        </span>
        {mod.href ? (
          <Link
            href={mod.href}
            onClick={(e) => e.stopPropagation()}
            className={`mt-4 inline-flex h-[36px] min-w-[124px] items-center justify-center gap-[10px] rounded-[8px] px-4 py-2 text-center text-[14px] font-medium leading-none tracking-[0.03em] transition-opacity hover:opacity-90 ${mod.badgeClass}`}
          >
            {mod.badge}
          </Link>
        ) : (
          <span
            className={`mt-4 inline-flex h-[36px] min-w-[124px] items-center justify-center gap-[10px] rounded-[8px] px-4 py-2 text-center text-[14px] font-medium leading-none tracking-[0.03em] ${mod.badgeClass}`}
          >
            {mod.badge}
          </span>
        )}
      </span>
    </button>
  );
}

export default function PlatformSection() {
  const [selectedId, setSelectedId] = useState<string>("intelligent-planning");

  const columns = [1, 2, 3, 4, 5].map((col) =>
    PLATFORM_MODULES.filter((m) => m.col === col)
  );

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block h-2 w-2 rotate-45 bg-[#008FDB]"
            aria-hidden="true"
          />
          <span className="h-px w-8 bg-[#008FDB]" aria-hidden="true" />
          <span className="text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
            The Platform
          </span>
        </div>

        <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[40px] lg:leading-[64px]">
          One Platform. Connected Planning{" "}
          <span className="text-[#008FDB]">Intelligence</span>.
        </h2>

        <p className="mt-4 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
          Explore our modular resource planning environment. From fatigue and
          competency intelligence to operational performance and shift reporting,
          each module contributes to a more complete understanding of the
          planning process.
          <br />
          Our platform is designed to support today&apos;s operational
          requirements while providing a foundation for future capabilities.
        </p>

        {/* Desktop 5-column Honeycomb Grid */}
        <div className="mt-14 hidden items-start justify-center xl:flex xl:-space-x-[56px]">
          {columns.map((colModules, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center gap-3 ${
                idx === 0 || idx === 4
                  ? "mt-[299px]"
                  : idx === 1 || idx === 3
                    ? "mt-[150px]"
                    : ""
              }`}
            >
              {colModules.map((mod) => (
                <ModuleHexagon
                  key={mod.id}
                  mod={mod}
                  isSelected={mod.id === selectedId}
                  onSelect={setSelectedId}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Tablet & Mobile Responsive Grid */}
        <div className="mt-12 grid grid-cols-1 place-items-center gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:hidden">
          {PLATFORM_MODULES.map((mod) => (
            <ModuleHexagon
              key={mod.id}
              mod={mod}
              isSelected={mod.id === selectedId}
              onSelect={setSelectedId}
            />
          ))}
        </div>

        {/* Caption */}
        <div className="mx-auto mt-12 max-w-[820px] text-center">
          <p className="text-center text-[20px] font-medium leading-none tracking-[0.01em] text-[#008FDB]">
            Modular by Design. Built Around Your Operation.
          </p>
          <p className="mt-4 text-center text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
            Select the capabilities that matter to your organisation and expand
            as your requirements develop.
            <br />
            Our approach brings people, tasks and operational intelligence
            together to support better planning decisions.
          </p>
        </div>
      </div>
    </section>
  );
}
