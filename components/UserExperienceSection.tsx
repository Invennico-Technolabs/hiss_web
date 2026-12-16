import Image from "next/image";
import { ArrowRight, Check, CheckCircle2 } from "lucide-react";

export default function UserExperienceSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
                  <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
                  <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
                </span>
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#061426] sm:text-[13px]">
                  User Experience
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#061426] sm:text-4xl lg:text-[40px] lg:leading-[56px]">
                User Experience Is{" "}
                <span className="text-[#008FDB]">Fundamental</span>.
              </h2>

              <p className="mt-5 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#008FDB] sm:text-[18px]">
                Technology should make people&apos;s work easier, not create
                another obstacle.
              </p>

              <div className="mt-5 max-w-[660px] space-y-3 text-[15px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
                <p>
                  A software product can be technically advanced, but its real
                  value depends on how effectively people can use it.
                  <br />
                  We believe user experience must be considered from the very
                  beginning of development.
                </p>
                <p>
                  By understanding the tasks people perform, the environments
                  they work in and the challenges they face, we can design
                  software that feels natural, practical and intuitive.
                </p>
              </div>
            </div>

            <div className="mt-10 overflow-hidden rounded-[20px] bg-[#EDF3F8] sm:max-w-[460px]">
              <Image
                src="/images/about-ux-screens.jpg"
                alt="One experience. Every screen."
                width={920}
                height={520}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="relative flex flex-col justify-between overflow-hidden rounded-[20px] bg-[#071526] p-7 text-white sm:p-9 lg:col-span-5 lg:min-h-[674px]">
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <h3 className="text-2xl font-[450] leading-[1.2] tracking-[0.01em] text-white sm:text-[32px] sm:leading-[38px]">
                Less friction.
                <br />
                More clarity.
              </h3>

              <svg
                viewBox="0 0 420 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mt-4 h-auto w-full"
                aria-hidden="true"
              >
                <path
                  d="M46 120 C95 120, 95 76, 138 76 M174 76 C210 76, 215 76, 248 76 M284 76 C315 76, 325 76, 354 76 M284 32 C315 32, 325 32, 354 32 M372 48 C372 62, 372 60, 372 62 M284 76 C310 116, 250 144, 210 144 M354 90 C320 130, 260 144, 210 144"
                  stroke="#64748B"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <path
                  d="M46 130 C90 140, 120 146, 174 146"
                  stroke="#35B9FF"
                  strokeWidth="1.5"
                />
                <path
                  d="M192 158 L192 180"
                  stroke="#35B9FF"
                  strokeWidth="1.5"
                />

                {[
                  { x: 20, y: 108 },
                  { x: 138, y: 62 },
                  { x: 248, y: 62 },
                  { x: 248, y: 18 },
                  { x: 354, y: 18 },
                  { x: 354, y: 62 },
                  { x: 174, y: 130 },
                ].map((node, idx) => (
                  <g key={idx}>
                    <rect
                      x={node.x}
                      y={node.y}
                      width="36"
                      height="26"
                      rx="3"
                      fill="#3B495B"
                      stroke="#64748B"
                      strokeOpacity="0.6"
                    />
                    <path
                      d={`M${node.x + 2} ${node.y + 2} L${node.x + 34} ${node.y + 24} M${node.x + 34} ${node.y + 2} L${node.x + 2} ${node.y + 24}`}
                      stroke="#94A3B8"
                      strokeOpacity="0.35"
                      strokeWidth="1"
                    />
                  </g>
                ))}
              </svg>
            </div>

            <div className="relative z-10 mt-2 rounded-[16px] bg-[#F1F5F9] p-6 text-[#061426] shadow-lg sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-1 flex-col items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DCE4EE] text-[13px] font-medium text-[#061426]">
                    1
                  </span>
                  <span className="text-[12px] font-medium text-[#061426]">
                    Choose
                  </span>
                </div>

                <span className="mb-5 h-px flex-1 bg-[#60B6DF]" />

                <div className="flex flex-1 flex-col items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DCE4EE] text-[13px] font-medium text-[#061426]">
                    2
                  </span>
                  <span className="text-[12px] font-medium text-[#061426]">
                    Review
                  </span>
                </div>

                <span className="mb-5 h-px flex-1 bg-[#60B6DF]" />

                <div className="flex flex-1 flex-col items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DCE4EE] text-[13px] font-medium text-[#061426]">
                    3
                  </span>
                  <span className="text-[12px] font-medium text-[#061426]">
                    Complete
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex h-10 items-center justify-between rounded-md border border-[#7AB8DA] bg-white px-3">
                  <span className="h-2 w-24 rounded-full bg-[#CBD5E1]" />
                  <Check className="h-3.5 w-3.5 text-[#008FDB]" />
                </div>
                <div className="flex h-10 items-center rounded-md border border-[#CBD5E1] bg-white px-3">
                  <span className="h-2 w-28 rounded-full bg-[#CBD5E1]" />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-center gap-3">
                <span className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#071526] px-5 text-[13px] font-medium text-white shadow-sm ring-2 ring-[#35B9FF]/50">
                  <span>Continue</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#E2E8F0] px-3 text-[12px] font-medium text-[#475569]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#64748B]" />
                  <span>Ready</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
