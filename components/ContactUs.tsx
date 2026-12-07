"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";

const SIMPLEX_URI =
  "https://smp17.simplex.im/a#prjAdMzlgp7DcC1dnOC2spj784itI1S3lbC8M_2eNNk";
const SALES_EMAIL = "sales@spacenet.network";

export default function ContactUs() {
  const [copied, setCopied] = useState<"simplex" | "email" | null>(null);

  const copyText = async (text: string, type: "simplex" | "email") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <section
      id="contact"
      className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 md:p-8 space-y-6"
    >
      <div className="border-b border-slate-800 pb-4">
        <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
          Direct Encrypted &amp; Institutional Channels
        </span>
        <h2 className="text-2xl md:text-3xl font-semibold text-white mt-1">
          Contact Us
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Connect directly with our orbital launch and ultra-long-range aircharter desk via encrypted SimpleX or email.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Corporate Sales &amp; Manifest Desk
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${SALES_EMAIL}`}
                className="text-lg font-mono text-sky-400 hover:text-sky-300 underline underline-offset-4"
              >
                {SALES_EMAIL}
              </a>
              <button
                type="button"
                onClick={() => copyText(SALES_EMAIL, "email")}
                className="px-3 py-1.5 rounded-md border border-slate-700 hover:border-sky-400 text-xs font-mono text-slate-200 transition cursor-pointer"
              >
                {copied === "email" ? "Copied!" : "Copy Email"}
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-emerald-400">
              SimpleX ID (Zero-Metadata Encrypted Chat)
            </div>
            <p className="text-xs text-slate-400">
              Scan the QR code with SimpleX Chat or open/copy the invite address below:
            </p>
            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-slate-300 break-all select-all">
              {SIMPLEX_URI}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={SIMPLEX_URI}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-md bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold text-xs transition"
              >
                Open in SimpleX →
              </a>
              <button
                type="button"
                onClick={() => copyText(SIMPLEX_URI, "simplex")}
                className="px-3.5 py-1.5 rounded-md border border-slate-700 hover:border-emerald-400 text-xs font-mono text-slate-200 transition cursor-pointer"
              >
                {copied === "simplex" ? "Copied SimpleX ID!" : "Copy SimpleX ID"}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl bg-slate-950 border border-slate-800 p-6 text-center space-y-3">
          <div className="p-4 rounded-xl bg-white shadow-lg">
            <QRCodeSVG
              value={SIMPLEX_URI}
              size={200}
              level="M"
              includeMargin={false}
              bgColor="#ffffff"
              fgColor="#020617"
            />
          </div>
          <div className="text-xs font-mono text-slate-300">
            Scan QR Code for SimpleX Chat
          </div>
          <div className="text-[11px] text-slate-500 max-w-xs">
            Direct end-to-end encrypted messaging for satellite launch manifests, charter tail availability, and escrow coordination.
          </div>
        </div>
      </div>
    </section>
  );
}
