"use client";

import { useState } from "react";

export default function InquiryDesk() {
  const [vertical, setVertical] = useState<"launch" | "aviation">("launch");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    organization: "",
    email: "",
    simplexOrHandle: "",
    orbitOrRoute: "",
    massOrPax: "",
    windowDate: "",
    settlement: "USDT / USDC",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="desk" className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 md:p-8 shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400">Direct Brokerage Desk</span>
          <h2 className="text-2xl font-semibold text-white mt-1">Request Launch Manifest or Charter Quote</h2>
        </div>
        <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800">
          <button
            type="button"
            onClick={() => { setVertical("launch"); setSubmitted(false); }}
            className={`px-4 py-2 text-sm font-medium rounded-md transition cursor-pointer ${
              vertical === "launch" ? "bg-sky-500 text-slate-950" : "text-slate-400 hover:text-white"
            }`}
          >
            Orbital Launch (100kg+ to 5 ton+)
          </button>
          <button
            type="button"
            onClick={() => { setVertical("aviation"); setSubmitted(false); }}
            className={`px-4 py-2 text-sm font-medium rounded-md transition cursor-pointer ${
              vertical === "aviation" ? "bg-emerald-400 text-slate-950" : "text-slate-400 hover:text-white"
            }`}
          >
            Air Charter / Jet Share
          </button>
        </div>
      </div>

      {submitted ? (
        <div className="py-10 text-center space-y-3">
          <div className="text-emerald-400 font-mono text-sm uppercase tracking-wider">Mandate Logged</div>
          <h3 className="text-xl font-semibold text-white">
            Your {vertical === "launch" ? "Launch Payload" : "Flight / Jet-Share"} Brief is Ready
          </h3>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            For immediate priority handling, forward your brief to{" "}
            <a href="mailto:sales@spacenet.network" className="text-sky-400 underline">
              sales@spacenet.network
            </a>{" "}
            or connect via our SimpleX QR code below ({form.settlement}).
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 px-5 py-2 rounded-lg border border-slate-700 text-sm text-slate-200 hover:border-sky-400 cursor-pointer"
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4 mt-6">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Principal / Authorized Representative *</label>
            <input
              required
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Company / Mission / Family Office *</label>
            <input
              required
              type="text"
              placeholder="Organization Name"
              value={form.organization}
              onChange={(e) => setForm({ ...form, organization: e.target.value })}
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Corporate Email *</label>
            <input
              required
              type="email"
              placeholder="name@company.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Encrypted Handle (SimpleX / Signal / Telegram)</label>
            <input
              type="text"
              placeholder="SimpleX contact or handle"
              value={form.simplexOrHandle}
              onChange={(e) => setForm({ ...form, simplexOrHandle: e.target.value })}
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">
              {vertical === "launch" ? "Target Orbit & Inclination *" : "Departure → Arrival ICAO / City Pair *"}
            </label>
            <input
              required
              type="text"
              placeholder={vertical === "launch" ? "e.g., 550 km SSO, 97.6° or GEO transfer" : "e.g., KTEB → VOBL or EGLL → RJTT"}
              value={form.orbitOrRoute}
              onChange={(e) => setForm({ ...form, orbitOrRoute: e.target.value })}
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">
              {vertical === "launch" ? "Payload Mass (kg) & Interface *" : "Preferred Aircraft / Program *"}
            </label>
            <input
              required
              type="text"
              placeholder={vertical === "launch" ? "e.g., 240 kg, 15-inch ESPA ring" : "e.g., Gulfstream G700 / Global 7500 / 50-hr share"}
              value={form.massOrPax}
              onChange={(e) => setForm({ ...form, massOrPax: e.target.value })}
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">
              {vertical === "launch" ? "Target Launch Window (Quarter / Year) *" : "Target Departure Date & Pax Count *"}
            </label>
            <input
              required
              type="text"
              placeholder={vertical === "launch" ? "e.g., Q3 2027" : "e.g., 2027-02-15 · 8 Pax"}
              value={form.windowDate}
              onChange={(e) => setForm({ ...form, windowDate: e.target.value })}
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Preferred Settlement Rail *</label>
            <select
              value={form.settlement}
              onChange={(e) => setForm({ ...form, settlement: e.target.value })}
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
            >
              <option>USDT / USDC</option>
              <option>BTC / ETH / SOL</option>
              <option>XMR / ZEC</option>
              <option>Fiat USD — Fedwire / ACH (NYC Bank)</option>
              <option>Fiat USD — International SWIFT Wire</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs text-slate-400 mb-1">Mission / Flight Specifications</label>
            <textarea
              rows={3}
              placeholder="Include rideshare vs. dedicated preference, export jurisdiction, or multi-leg charter requirements..."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
            />
          </div>
          <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
            <span className="text-xs text-slate-500">
              All inquiries handled under strict bilateral confidentiality. Counterparty directory remains offline.
            </span>
            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition cursor-pointer"
            >
              Submit Brokerage Mandate →
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
