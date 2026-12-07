"use client";

import { useEffect, useRef, useState } from "react";

type OrbitMode = "LEO" | "SSO" | "GEO";

const ORBIT_SPECS: Record<
  OrbitMode,
  { altitude: string; inclination: string; color: string; radiusScale: number; tiltX: number; tiltZ: number }
> = {
  LEO: {
    altitude: "400 – 1,200 km",
    inclination: "0° – 53° / Mid-Inclination",
    color: "#38bdf8",
    radiusScale: 1.25,
    tiltX: 0.42,
    tiltZ: 0.25,
  },
  SSO: {
    altitude: "500 – 800 km",
    inclination: "~97.4° – 98.2° Sun-Synchronous",
    color: "#34d399",
    radiusScale: 1.42,
    tiltX: 1.22,
    tiltZ: 0.48,
  },
  GEO: {
    altitude: "35,786 km (GTO / GEO Transfer)",
    inclination: "~0° – 28.5° Geostationary",
    color: "#f59e0b",
    radiusScale: 1.72,
    tiltX: 0.14,
    tiltZ: -0.12,
  },
};

export default function Orbital3DSim() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [orbit, setOrbit] = useState<OrbitMode>("SSO");
  const orbitRef = useRef<OrbitMode>("SSO");

  useEffect(() => {
    orbitRef.current = orbit;
  }, [orbit]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let rotY = 0.5;
    let rotX = 0.35;
    let phase = 0;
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
      rotY += (pt.clientX - lastX) * 0.008;
      rotX = Math.max(-1.2, Math.min(1.2, rotX + (pt.clientY - lastY) * 0.008));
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
      const cyRot = Math.cos(rotY);
      const syRot = Math.sin(rotY);
      const x1 = x * cyRot - z * syRot;
      const z1 = x * syRot + z * cyRot;

      const cxRot = Math.cos(rotX);
      const sxRot = Math.sin(rotX);
      const y2 = y * cxRot - z1 * sxRot;
      const z2 = y * sxRot + z1 * cxRot;

      const persp = 3.6 / (3.6 + z2);
      return { x: cx + x1 * scale * persp, y: cy + y2 * scale * persp, z: z2, p: persp };
    };

    const drawOrbitRing = (
      modeKey: OrbitMode,
      cx: number,
      cy: number,
      scale: number,
      active: boolean
    ) => {
      const spec = ORBIT_SPECS[modeKey];
      const r = spec.radiusScale;
      const steps = 72;
      const pts: { x: number; y: number; z: number }[] = [];

      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        let px = r * Math.cos(a);
        let py = 0;
        let pz = r * Math.sin(a);

        // Apply orbital inclination tilt
        const yTilted = py * Math.cos(spec.tiltX) - pz * Math.sin(spec.tiltX);
        const zTilted = py * Math.sin(spec.tiltX) + pz * Math.cos(spec.tiltX);
        const xFinal = px * Math.cos(spec.tiltZ) - yTilted * Math.sin(spec.tiltZ);
        const yFinal = px * Math.sin(spec.tiltZ) + yTilted * Math.cos(spec.tiltZ);
        pts.push({ x: xFinal, y: yFinal, z: zTilted });
      }

      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const pr = project(pts[i].x, pts[i].y, pts[i].z, cx, cy, scale);
        if (i === 0) ctx.moveTo(pr.x, pr.y);
        else ctx.lineTo(pr.x, pr.y);
      }
      ctx.strokeStyle = active ? spec.color : "rgba(148, 163, 184, 0.22)";
      ctx.lineWidth = active ? 2.4 : 1.1;
      ctx.setLineDash(active ? [] : [4, 4]);
      ctx.stroke();
      ctx.restore();

      if (active) {
        // Payload / satellite marker along orbit
        const idx = Math.floor(((phase % (Math.PI * 2)) / (Math.PI * 2)) * steps);
        const sat = pts[idx];
        const satPr = project(sat.x, sat.y, sat.z, cx, cy, scale);

        // Launch ascent arc from surface to orbital insertion point
        const launchStart = project(0.45, -0.65, 0.55, cx, cy, scale);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(launchStart.x, launchStart.y);
        ctx.quadraticCurveTo(cx + 35, cy - 85, satPr.x, satPr.y);
        ctx.strokeStyle = "rgba(251, 191, 36, 0.65)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.restore();

        ctx.beginPath();
        ctx.arc(satPr.x, satPr.y, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = spec.color;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();
      }
    };

    const render = () => {
      if (!dragging) {
        rotY += 0.0045;
      }
      phase += 0.018;

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.52;
      const scale = Math.min(w, h) * 0.24;

      // Earth wireframe sphere
      const earthR = 0.78;
      ctx.save();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.28)";
      ctx.lineWidth = 1;
      for (let lat = -60; lat <= 60; lat += 30) {
        const phi = (lat * Math.PI) / 180;
        const ringR = earthR * Math.cos(phi);
        const ry = earthR * Math.sin(phi);
        ctx.beginPath();
        for (let i = 0; i <= 36; i++) {
          const th = (i / 36) * Math.PI * 2;
          const pr = project(ringR * Math.cos(th), ry, ringR * Math.sin(th), cx, cy, scale);
          if (i === 0) ctx.moveTo(pr.x, pr.y);
          else ctx.lineTo(pr.x, pr.y);
        }
        ctx.stroke();
      }
      for (let lon = 0; lon < 180; lon += 30) {
        const th = (lon * Math.PI) / 180;
        ctx.beginPath();
        for (let i = 0; i <= 36; i++) {
          const phi = ((i / 36) - 0.5) * Math.PI;
          const pr = project(
            earthR * Math.cos(phi) * Math.cos(th),
            earthR * Math.sin(phi),
            earthR * Math.cos(phi) * Math.sin(th),
            cx,
            cy,
            scale
          );
          if (i === 0) ctx.moveTo(pr.x, pr.y);
          else ctx.lineTo(pr.x, pr.y);
        }
        ctx.stroke();
      }
      ctx.restore();

      const current = orbitRef.current;
      (["LEO", "SSO", "GEO"] as OrbitMode[]).forEach((m) => {
        if (m !== current) drawOrbitRing(m, cx, cy, scale, false);
      });
      drawOrbitRing(current, cx, cy, scale, true);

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

  const activeSpec = ORBIT_SPECS[orbit];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 md:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-sky-400">
            Interactive 3D Orbital Simulation (Drag to Rotate)
          </span>
          <h3 className="text-lg font-semibold text-white">
            100 kg+ Payload Insertion &amp; Orbital Regimes
          </h3>
        </div>
        <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800 self-start">
          {(["LEO", "SSO", "GEO"] as OrbitMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setOrbit(mode)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-semibold transition cursor-pointer ${
                orbit === mode ? "bg-sky-500 text-slate-950" : "text-slate-400 hover:text-white"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="w-full h-72 md:h-80 rounded-xl bg-slate-950 border border-slate-800 cursor-grab active:cursor-grabbing block"
      />

      <div className="grid sm:grid-cols-3 gap-3 text-xs font-mono">
        <div className="rounded-lg bg-slate-950 border border-slate-800 p-3">
          <div className="text-slate-500">ALTITUDE BAND</div>
          <div className="text-slate-200 mt-0.5">{activeSpec.altitude}</div>
        </div>
        <div className="rounded-lg bg-slate-950 border border-slate-800 p-3">
          <div className="text-slate-500">INCLINATION</div>
          <div className="text-slate-200 mt-0.5">{activeSpec.inclination}</div>
        </div>
        <div className="rounded-lg bg-slate-950 border border-slate-800 p-3">
          <div className="text-slate-500">PAYLOAD CLASS</div>
          <div className="text-sky-400 mt-0.5">100 kg+ to 5 ton+ Rideshare &amp; Dedicated</div>
        </div>
      </div>
    </div>
  );
}
