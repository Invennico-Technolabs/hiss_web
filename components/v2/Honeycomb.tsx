const HPE_MODULES: [name: string, x: number, y: number, comingSoon: boolean][] = [
  ["Fatigue Management", 19, 20.5, false],
  ["Fleet Planning", 45, 20.5, true],
  ["Network Planning", 71, 20.5, true],
  ["Competency Management", 32, 50, false],
  ["Intelligent Planning", 58, 50, true],
  ["Maintenance Planning", 84, 50, true],
  ["Shift Reporting", 19, 79.5, false],
  ["Performance", 45, 79.5, false],
  ["Worksite Planning", 71, 79.5, true],
];

export default function Honeycomb() {
  const label = HPE_MODULES.map(
    ([name, , , comingSoon]) => `${name}${comingSoon ? " (Coming soon)" : ""}`
  ).join(", ");

  return (
    <div
      role="img"
      aria-label={`Human Performance Engine: nine connected modules. ${label}.`}
      className="relative flex aspect-[1.16] w-full items-center justify-center overflow-visible px-4 pb-4 pt-[19px]"
      style={{ background: "radial-gradient(ellipse at 50% 50%, #183b52, #07101f 76%)" }}
    >
      <div className="flex h-full w-full flex-col items-center justify-center gap-3">
        <div className="text-center text-[clamp(17px,1.7vw,22px)] font-semibold leading-[1.2] text-white">
          Human Performance Engine
        </div>

        <div className="relative h-full min-h-0 w-full flex-1">
          {HPE_MODULES.map(([name, x, y, comingSoon]) => {
            const clipPath = "polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)";
            return (
              <div
                key={name}
                className="absolute flex h-[39%] w-[25.6%] -translate-x-1/2 -translate-y-1/2 items-center justify-center text-center"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  clipPath,
                  background: comingSoon ? "#627d93" : "#72d1e5",
                }}
              >
                <div
                  className="absolute inset-[2px] flex items-center justify-center"
                  style={{ clipPath, background: comingSoon ? "#17293c" : "#1b4a61" }}
                >
                  <span className="relative z-10 w-[83%] text-balance text-[clamp(10px,1.05vw,14px)] font-[650] leading-[1.18] text-[#e8f5fa]">
                    {name}
                    {comingSoon && (
                      <small className="mt-1.5 block text-[clamp(9px,0.8vw,11px)] font-medium text-[#c3d2e0]">
                        Coming soon
                      </small>
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-x-[18px] gap-y-2 text-[11px] leading-[1.35] text-[#d7e3eb]">
          <span className="flex items-center gap-1.5">
            <i className="inline-block h-[9px] w-[9px] bg-[#72d1e5]" /> Available modules
          </span>
          <span className="flex items-center gap-1.5">
            <i className="inline-block h-[9px] w-[9px] bg-[#627d93]" /> Coming soon
          </span>
        </div>
      </div>
    </div>
  );
}
