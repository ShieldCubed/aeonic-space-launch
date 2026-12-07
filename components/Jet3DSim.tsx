"use client";

import { useEffect, useRef, useState } from "react";

type JetModel = "G700" | "GLOBAL7500";

const JET_SPECS: Record<
  JetModel,
  {
    name: string;
    range: string;
    speed: string;
    ceiling: string;
    samplePairs: string;
    wingSpan: number;
    fuselageLen: number;
    accent: string;
  }
> = {
  G700: {
    name: "Gulfstream G700",
    range: "7,750 nm @ Mach 0.85",
    speed: "Up to Mach 0.935",
    ceiling: "51,000 ft",
    samplePairs: "NYC → Tokyo · Bengaluru → London · Dubai → Sao Paulo",
    wingSpan: 1.38,
    fuselageLen: 1.55,
    accent: "#34d399",
  },
  GLOBAL7500: {
    name: "Bombardier Global 7500",
    range: "7,700 nm @ Mach 0.85",
    speed: "Up to Mach 0.925",
    ceiling: "51,000 ft",
    samplePairs: "Singapore → Los Angeles · London → Perth · Zurich → Riyadh",
    wingSpan: 1.44,
    fuselageLen: 1.62,
    accent: "#38bdf8",
  },
};

export default function Jet3DSim() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [jet, setJet] = useState<JetModel>("G700");
  const jetRef = useRef<JetModel>("G700");

  useEffect(() => {
    jetRef.current = jet;
  }, [jet]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let yaw = 0.65;
    let pitch = 0.28;
    let tick = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };
    resize();
    window.addEventListener("resize", resize);

    const onDown = (e: MouseEvent | TouchEvent) => {
      dragging = true;
      const pt = "touches" in e ? e.touches[0] : e;
      lastX = pt.clientX;
      lastY = pt.clientY;
    };
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragging) return;
      const pt = "touches" in e ? e.touches[0] : e;
      yaw += (pt.clientX - lastX) * 0.008;
      pitch = Math.max(-1.0, Math.min(1.0, pitch + (pt.clientY - lastY) * 0.008));
      lastX = pt.clientX;
      lastY = pt.clientY;
    };
    const onUp = () => {
      dragging = false;
    };

    canvas.addEventListener("mousedown", onDown);
    canvas.addEventListener("touchstart", onDown, { passive: true });
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchend", onUp);

    const project = (x: number, y: number, z: number, cx: number, cy: number, scale: number) => {
      const cyaw = Math.cos(yaw);
      const syaw = Math.sin(yaw);
      const x1 = x * cyaw - z * syaw;
      const z1 = x * syaw + z * cyaw;

      const cpitch = Math.cos(pitch);
      const spitch = Math.sin(pitch);
      const y2 = y * cpitch - z1 * spitch;
      const z2 = y * spitch + z1 * cpitch;

      const p = 3.8 / (3.8 + z2);
      return { x: cx + x1 * scale * p, y: cy + y2 * scale * p, z: z2 };
    };

    const drawLine3D = (
      a: [number, number, number],
      b: [number, number, number],
      cx: number,
      cy: number,
      scale: number,
      stroke: string,
      width = 1.6
    ) => {
      const pa = project(a[0], a[1], a[2], cx, cy, scale);
      const pb = project(b[0], b[1], b[2], cx, cy, scale);
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    };

    const render = () => {
      if (!dragging) {
        yaw += 0.004;
      }
      tick += 0.03;

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.53 + Math.sin(tick) * 4;
      const scale = Math.min(w, h) * 0.36;

      const spec = JET_SPECS[jetRef.current];
      const len = spec.fuselageLen;
      const span = spec.wingSpan;

      // Subtle range-envelope ring around aircraft
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= 64; i++) {
        const ang = (i / 64) * Math.PI * 2;
        const pr = project(Math.cos(ang) * 1.65, -0.35, Math.sin(ang) * 1.65, cx, cy, scale);
        if (i === 0) ctx.moveTo(pr.x, pr.y);
        else ctx.lineTo(pr.x, pr.y);
      }
      ctx.strokeStyle = "rgba(52, 211, 153, 0.2)";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.restore();

      // Fuselage spine & rails (nose at +Z, tail at -Z)
      const nose: [number, number, number] = [0, -0.02, len * 0.65];
      const tail: [number, number, number] = [0, 0.04, -len * 0.65];
      drawLine3D(nose, tail, cx, cy, scale, spec.accent, 3);

      const cabinHalfW = 0.14;
      const cabinHalfH = 0.14;
      const fwdZ = len * 0.38;
      const aftZ = -len * 0.42;

      const cornersFwd: [number, number, number][] = [
        [-cabinHalfW, -cabinHalfH, fwdZ],
        [cabinHalfW, -cabinHalfH, fwdZ],
        [cabinHalfW, cabinHalfH, fwdZ],
        [-cabinHalfW, cabinHalfH, fwdZ],
      ];
      const cornersAft: [number, number, number][] = [
        [-cabinHalfW * 0.85, -cabinHalfH * 0.85, aftZ],
        [cabinHalfW * 0.85, -cabinHalfH * 0.85, aftZ],
        [cabinHalfW * 0.85, cabinHalfH * 0.85, aftZ],
        [-cabinHalfW * 0.85, cabinHalfH * 0.85, aftZ],
      ];

      for (let i = 0; i < 4; i++) {
        drawLine3D(cornersFwd[i], cornersAft[i], cx, cy, scale, "rgba(226, 232, 240, 0.55)", 1.3);
        drawLine3D(cornersFwd[i], nose, cx, cy, scale, "rgba(148, 163, 184, 0.45)", 1.1);
        drawLine3D(cornersAft[i], tail, cx, cy, scale, "rgba(148, 163, 184, 0.45)", 1.1);
      }

      // Swept main wings
      const wingRootZ = len * 0.06;
      const wingTipZ = -len * 0.24;
      drawLine3D([0, 0.05, wingRootZ + 0.18], [span, 0.08, wingTipZ], cx, cy, scale, spec.accent, 2.5);
      drawLine3D([span, 0.08, wingTipZ], [span * 0.92, 0.08, wingTipZ - 0.18], cx, cy, scale, spec.accent, 2);
      drawLine3D([span * 0.92, 0.08, wingTipZ - 0.18], [0, 0.05, wingRootZ - 0.16], cx, cy, scale, spec.accent, 2);

      drawLine3D([0, 0.05, wingRootZ + 0.18], [-span, 0.08, wingTipZ], cx, cy, scale, spec.accent, 2.5);
      drawLine3D([-span, 0.08, wingTipZ], [-span * 0.92, 0.08, wingTipZ - 0.18], cx, cy, scale, spec.accent, 2);
      drawLine3D([-span * 0.92, 0.08, wingTipZ - 0.18], [0, 0.05, wingRootZ - 0.16], cx, cy, scale, spec.accent, 2);

      // T-tail vertical & horizontal stabilizers
      const finTop: [number, number, number] = [0, -0.46, -len * 0.55];
      drawLine3D(tail, finTop, cx, cy, scale, "#e2e8f0", 2.2);
      drawLine3D([-0.42, -0.44, -len * 0.62], [0.42, -0.44, -len * 0.62], cx, cy, scale, "#e2e8f0", 2);

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousedown", onDown);
      canvas.removeEventListener("touchstart", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchend", onUp);
    };
  }, []);

  const currentJet = JET_SPECS[jet];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 md:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
            Interactive 3D Airframe &amp; Range Simulation (Drag to Rotate)
          </span>
          <h3 className="text-lg font-semibold text-white">
            Ultra-Long-Range Cabin &amp; Intercontinental Envelope
          </h3>
        </div>
        <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800 self-start">
          <button
            type="button"
            onClick={() => setJet("G700")}
            className={`px-3 py-1.5 rounded-md text-xs font-mono font-semibold transition cursor-pointer ${
              jet === "G700" ? "bg-emerald-400 text-slate-950" : "text-slate-400 hover:text-white"
            }`}
          >
            Gulfstream G700
          </button>
          <button
            type="button"
            onClick={() => setJet("GLOBAL7500")}
            className={`px-3 py-1.5 rounded-md text-xs font-mono font-semibold transition cursor-pointer ${
              jet === "GLOBAL7500" ? "bg-sky-500 text-slate-950" : "text-slate-400 hover:text-white"
            }`}
          >
            Global 7500
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="w-full h-72 md:h-80 rounded-xl bg-slate-950 border border-slate-800 cursor-grab active:cursor-grabbing block"
      />

      <div className="grid sm:grid-cols-3 gap-3 text-xs font-mono">
        <div className="rounded-lg bg-slate-950 border border-slate-800 p-3">
          <div className="text-slate-500">NON-STOP RANGE</div>
          <div className="text-slate-200 mt-0.5">{currentJet.range}</div>
        </div>
        <div className="rounded-lg bg-slate-950 border border-slate-800 p-3">
          <div className="text-slate-500">SPEED &amp; CEILING</div>
          <div className="text-slate-200 mt-0.5">
            {currentJet.speed} · {currentJet.ceiling}
          </div>
        </div>
        <div className="rounded-lg bg-slate-950 border border-slate-800 p-3">
          <div className="text-slate-500">SAMPLE CITY PAIRS</div>
          <div className="text-emerald-400 mt-0.5">{currentJet.samplePairs}</div>
        </div>
      </div>
    </div>
  );
}
