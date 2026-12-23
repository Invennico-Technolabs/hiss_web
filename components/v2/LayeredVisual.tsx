"use client";

import { useState, type CSSProperties } from "react";

export default function LayeredVisual({ tag }: { tag: string }) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={`layered-visual relative aspect-[1.65] min-h-[315px] w-full overflow-hidden bg-hiss-navy ${
        paused ? "is-paused" : ""
      }`}
      style={{ "--layer-art": "url(/images/v2/software-layers.jpg)" } as CSSProperties}
    >
      <div className="layer-stage">
        <div className="layer-motion">
          <div className="layer-piece layer-base" />
          <div className="data-link link-left" />
          <div className="data-link link-front" />
          <div className="data-link link-right" />
          <div className="layer-piece layer-middle" />
          <div className="layer-piece layer-top" />
          <div className="layer-glow" />
        </div>
        <div className="layer-static" />
      </div>

      <span className="absolute bottom-3 left-4 z-10 bg-[#07101f]/85 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
        {tag}
      </span>

      <button
        type="button"
        onClick={() => setPaused((prev) => !prev)}
        aria-label={paused ? "Play animation" : "Pause animation"}
        aria-pressed={paused}
        className="absolute bottom-3 right-3 z-10 grid h-8 w-8 place-items-center rounded border border-[#6b9bb8]/50 bg-[#07101f]/80 text-[15px] leading-none text-[#e7f3fa] hover:bg-[#12344d]"
      >
        {paused ? "▶" : "Ⅱ"}
      </button>

      <style>{`
        .layered-visual {
          isolation: isolate;
          background: radial-gradient(ellipse at 50% 52%, #0b263b 0%, #07182a 35%, #07101f 75%);
          --cycle: 10s;
        }
        .layer-stage {
          position: absolute;
          top: 0;
          left: 50%;
          height: 100%;
          aspect-ratio: 5 / 6;
          transform: translateX(-50%);
          overflow: hidden;
          isolation: isolate;
        }
        .layer-static, .layer-piece {
          position: absolute;
          inset: 0;
          background-image: var(--layer-art);
          background-size: 100% 100%;
          background-repeat: no-repeat;
        }
        .layer-static {
          z-index: 8;
          animation: art-crossfade var(--cycle) ease-in-out infinite;
        }
        .layer-motion {
          position: absolute;
          inset: 0;
          z-index: 1;
          animation: cluster-shift var(--cycle) cubic-bezier(.45,0,.25,1) infinite;
        }
        .layer-piece { will-change: transform; }
        .layer-base {
          z-index: 1;
          clip-path: polygon(6.2% 66.7%,7.3% 65.5%,17.0% 64.4%,20.0% 65.8%,25.5% 67.1%,50% 61.2%,75% 57.6%,92.1% 67.2%,93.7% 69.6%,93.7% 73.7%,92.0% 75.5%,28.5% 87.9%,23.2% 88.2%,20.6% 86.6%,7.1% 73.6%,6.2% 71%);
        }
        .layer-middle {
          z-index: 3;
          clip-path: polygon(6.1% 48.4%,6.6% 46.7%,10% 45.3%,32.3% 42.0%,42.7% 40.3%,65.6% 36.2%,70% 35.9%,74.4% 37.5%,92.0% 48.3%,93.8% 50%,93.7% 52.1%,91.3% 54.5%,26.1% 67.5%,23.6% 67.1%,20.5% 66.1%,7% 51.3%);
          animation: middle-align var(--cycle) cubic-bezier(.45,0,.25,1) infinite;
        }
        .layer-top {
          z-index: 4;
          clip-path: polygon(6.1% 28.5%,6.8% 26.7%,11.4% 25.3%,63.8% 13.8%,68.7% 12.9%,72.2% 13.8%,75.8% 15.4%,92.2% 26.7%,93.6% 28.3%,93.6% 30.5%,91.4% 32.1%,27.1% 43.2%,23.1% 43.3%,20.3% 42.2%,7.3% 32%);
          animation: top-align var(--cycle) cubic-bezier(.45,0,.25,1) infinite;
        }
        .layer-glow {
          position: absolute;
          z-index: 5;
          left: 13%;
          right: 13%;
          top: 57%;
          height: 22%;
          background: radial-gradient(ellipse, #63f2ff44 0%, #49d7fc18 42%, transparent 72%);
          filter: blur(10px);
          mix-blend-mode: screen;
          opacity: 0;
          pointer-events: none;
          animation: connected-pulse var(--cycle) ease-in-out infinite;
        }
        .data-link {
          position: absolute;
          z-index: 2;
          width: 1px;
          background: linear-gradient(to bottom, #33f1ff, #55d6ef88, #34e9ff);
          box-shadow: 0 0 5px #33ddff, 0 0 11px #28c3f3;
          transform-origin: bottom;
          animation: link-compress var(--cycle) cubic-bezier(.45,0,.25,1) infinite;
        }
        .link-left { left: 9.7%; top: 33%; height: 33.5%; }
        .link-front { left: 25.5%; top: 42.7%; height: 37.8%; }
        .link-right { left: 90.8%; top: 30.4%; height: 38.2%; }

        .layered-visual.is-paused * { animation-play-state: paused !important; }

        @keyframes cluster-shift { 0%,18%,84%,100% { transform: translateY(0); } 44%,61% { transform: translateY(-16%); } }
        @keyframes middle-align { 0%,18%,84%,100% { transform: translateY(0); } 44%,61% { transform: translateY(17%); } }
        @keyframes top-align { 0%,18%,84%,100% { transform: translateY(0); } 44%,61% { transform: translateY(34%); } }
        @keyframes link-compress { 0%,18%,84%,100% { transform: scaleY(1); opacity: .95; } 44%,61% { transform: scaleY(.14); opacity: .25; } }
        @keyframes connected-pulse { 0%,22%,83%,100% { opacity: 0; } 45%,59% { opacity: .9; } 52% { opacity: .4; } }
        @keyframes art-crossfade { 0%,10%,94%,100% { opacity: 1; } 18%,85% { opacity: 0; } }

        @media (prefers-reduced-motion: reduce) {
          .layered-visual * { animation: none !important; }
          .layered-visual .layer-static { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
