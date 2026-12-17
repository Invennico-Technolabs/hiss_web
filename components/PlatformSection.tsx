"use client";

import { useRouter } from "next/navigation";

interface PlatformModule {
  id: string;
  title: string;
  color: string;
  position: {
    left: string;
    top: string;
  };
  href?: string;
}

const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: "fatigue-management",
    title: "Fatigue\nManagement",
    color: "#B5DCCB",
    position: { left: "37.8%", top: "-1%" },
    href: "/fatigue-page",
  },
  {
    id: "fleet-planning",
    title: "Fleet\nPlanning",
    color: "#F0F1F2",
    position: { left: "21.9%", top: "15.5%" },
    href: "/solutions/intelligent-planning",
  },
  {
    id: "network-planning",
    title: "Network\nPlanning",
    color: "#F0F1F2",
    position: { left: "6.1%", top: "32.7%" },
    href: "/solutions/intelligent-planning",
  },
  {
    id: "maintenance-planning",
    title: "Maintenance\nPlanning",
    color: "#F0F1F2",
    position: { left: "21.9%", top: "49.7%" },
    href: "/solutions/intelligent-planning",
  },
  {
    id: "shift-reporting",
    title: "Shift\nReporting",
    color: "#AEBCCD",
    position: { left: "37.8%", top: "66.5%" },
    href: "/solutions/intelligent-planning/shift-reporting",
  },
  {
    id: "intelligent-planning",
    title: "Intelligent\nPlanning",
    color: "#A8D3E9",
    position: { left: "37.8%", top: "32.7%" },
    href: "/solutions/intelligent-planning",
  },
  {
    id: "competency-management",
    title: "Competency\nManagement",
    color: "#D0C4E8",
    position: { left: "53.7%", top: "15.5%" },
    href: "/solutions/intelligent-planning/competency-management",
  },
  {
    id: "performance",
    title: "Performance",
    color: "#F1DFA0",
    position: { left: "53.7%", top: "49.7%" },
    href: "/solutions/intelligent-planning/performance",
  },
  {
    id: "worksite-planning",
    title: "Worksite\nPlanning",
    color: "#F0F1F2",
    position: { left: "69.5%", top: "32.7%" },
    href: "/solutions/intelligent-planning",
  },
];

const HEXAGON_CLIP_PATH =
  "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";

const CLICKABLE_MODULES = [
  "fatigue-management",
  "competency-management",
  "performance",
  "shift-reporting",
];

function ModuleHexagon({ mod }: { mod: PlatformModule }) {
  const router = useRouter();
  const isClickable = CLICKABLE_MODULES.includes(mod.id);

  // The glow sits on the button and the hexagon clip on its children, because
  // clip-path would cut the glow off. Only the clipped face takes the pointer,
  // so the overlapping corners of neighbouring tiles don't steal clicks.
  return (
    <button
      type="button"
      onClick={() => mod.href && router.push(mod.href)}
      className={`
        group
        pointer-events-none
        absolute
        z-10
        h-[33%]
        w-[20.2%]
        text-center
        text-[clamp(8px,2vw,12px)]
        font-medium
        leading-[1.4]
        text-[#111827]
        transition-[translate,scale,filter]
        duration-200
        ease-out
        ${isClickable ? "cursor-pointer" : "cursor-default"}
        hover:z-20
        hover:-translate-y-0.5
        hover:scale-[1.025]
        hover:[filter:drop-shadow(0_2px_8px_rgba(0,143,219,0.35))]
        focus:outline-none
        focus-visible:z-20
        focus-visible:-translate-y-0.5
        focus-visible:scale-[1.025]
        focus-visible:[filter:drop-shadow(0_2px_8px_rgba(0,143,219,0.35))]
        motion-reduce:transition-none
        motion-reduce:hover:translate-y-0
        motion-reduce:hover:scale-100
        motion-reduce:focus-visible:translate-y-0
        motion-reduce:focus-visible:scale-100
        xl:text-[clamp(10px,1.4vw,14px)]
      `}
      style={{ left: mod.position.left, top: mod.position.top }}
    >
      <span
        aria-hidden="true"
        className="absolute -inset-1 bg-[#07101F] opacity-0 group-focus-visible:opacity-100"
        style={{ clipPath: HEXAGON_CLIP_PATH }}
      />
      <span
        className="pointer-events-auto absolute inset-0 flex items-center justify-center whitespace-pre-line px-2"
        style={{ backgroundColor: mod.color, clipPath: HEXAGON_CLIP_PATH }}
      >
        {mod.title}
      </span>
    </button>
  );
}

export default function PlatformSection() {
  return (
    <section id="platform" className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex items-center gap-2.5">
          <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-[8px] w-[8px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
            <span className="absolute left-[6px] top-1/2 h-px w-[28px] -translate-y-1/2 bg-[#008FDB]" />
          </span>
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

        {/* Honeycomb: vertical padding leaves room for the hover lift and glow */}
        <div className="mx-auto mt-2 w-full max-w-[962px] overflow-hidden py-10 xl:mt-4">
          <div className="relative mx-auto aspect-[962/517] w-full min-w-[320px]">
            {PLATFORM_MODULES.map((mod) => (
              <ModuleHexagon key={mod.id} mod={mod} />
            ))}
          </div>
        </div>

        {/* Caption */}
        <div className="mx-auto mt-2 max-w-[820px] text-center">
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
