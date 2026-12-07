import InquiryDesk from "@/components/InquiryDesk";
import ContactUs from "@/components/ContactUs";
import Orbital3DSim from "@/components/Orbital3DSim";
import Jet3DSim from "@/components/Jet3DSim";

export default function Home() {
  const launchVehicles = [
    {
      name: "Falcon 9 & Falcon Heavy",
      operator: "SpaceX",
      orbits: "LEO · SSO · GTO / GEO",
      payload: "100 kg+ to 5 ton+ (rideshare ports & dedicated missions)",
      note: "High-cadence Transporter / Bandwagon SSO & mid-inclination manifests plus multi-ton GTO/GEO capacity.",
    },
    {
      name: "Electron & Neutron",
      operator: "Rocket Lab",
      orbits: "LEO · SSO · Deep Space / GEO-capable",
      payload: "100 kg+ to 5 ton+ class (Electron smallsat; Neutron medium-lift)",
      note: "Precision orbital insertion and dedicated medium-lift launch scheduling.",
    },
    {
      name: "Vulcan Centaur",
      operator: "United Launch Alliance (ULA)",
      orbits: "LEO · SSO · Direct GEO",
      payload: "100 kg+ to 5 ton+ secondary & dedicated primary",
      note: "High-energy Centaur V upper stage for direct Geostationary Orbit insertion.",
    },
    {
      name: "Ariane 6",
      operator: "Arianespace",
      orbits: "LEO · SSO · GTO / GEO",
      payload: "100 kg+ to 5 ton+ multi-payload dispenser & dedicated",
      note: "European heavy-lift access with restartable Vinci upper stage.",
    },
    {
      name: "LVM3 · PSLV · SSLV",
      operator: "ISRO / NSIL",
      orbits: "LEO · SSO · GTO / GEO",
      payload: "100 kg+ to 5 ton+ commercial & dedicated",
      note: "Proven equatorial & sun-synchronous deployment from Satish Dhawan Space Centre.",
    },
  ];

  const aviationFleet = [
    {
      model: "Gulfstream G700",
      range: "7,750 nm (~14,353 km) · Mach 0.935",
      cabin: "Up to 5 living areas · Ultra-low cabin altitude",
      access: "On-Demand Charter · Fractional Jet Shares · Block Hours",
    },
    {
      model: "Bombardier Global 7500",
      range: "7,700 nm (~14,260 km) · Mach 0.925",
      cabin: "4 true living spaces · Full crew suite",
      access: "Global Charter · Fractional Ownership · Jet Cards",
    },
    {
      model: "Gulfstream G650ER / G800 Class",
      range: "7,500 – 8,000 nm (~13,890 – 14,816 km)",
      cabin: "Non-stop intercontinental NYC–DXB / LON–SIN / BLR–SFO",
      access: "Worldwide Fleet Sourcing via Tier-1 Operators (NetJets, VistaJet, Flexjet)",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="font-semibold tracking-wider text-white text-lg">
            AEONIC<span className="text-sky-400">.SPACE</span>
          </a>
          <div className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#launch" className="hover:text-white">Orbital Launch</a>
            <a href="#aviation" className="hover:text-white">Ultra-Long-Range Jets</a>
            <a href="#settlement" className="hover:text-white">Settlement</a>
            <a href="#contact" className="hover:text-white">Contact Us</a>
            <a
              href="#desk"
              className="px-4 py-2 rounded-lg bg-sky-500 text-slate-950 font-semibold hover:bg-sky-400 transition"
            >
              Request Quote
            </a>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-6xl mx-auto px-6 py-16 space-y-24">
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-300 text-xs font-mono">
            ORBITAL MANIFESTS (100 KG+ TO 5 TON+) · ULTRA-LONG-RANGE AVIATION · MULTI-ASSET SETTLEMENT
          </div>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white max-w-4xl leading-tight">
            Global Brokerage for <span className="text-sky-400">Orbital Launch</span> &amp;{" "}
            <span className="text-emerald-400">Ultra-Long-Range Jet</span> Capacity.
          </h1>
          <p className="text-slate-300 text-lg max-w-3xl leading-relaxed">
            Aeonic connects satellite operators, commercial/defense payload teams, and global principals with verified
            100 kg+ to 5 ton+ launch capacity to LEO, SSO, and GEO—alongside Gulfstream G700 and Bombardier Global 7500
            charters and fractional jet shares.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#desk"
              className="px-6 py-3.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition"
            >
              Book Launch Slot or Charter →
            </a>
            <a
              href="#contact"
              className="px-6 py-3.5 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 font-medium text-sm transition"
            >
              Contact Desk (Email &amp; SimpleX QR)
            </a>
          </div>
        </section>

        <section id="launch" className="space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-400">Space Launch Brokerage</span>
            <h2 className="text-3xl font-semibold text-white mt-1">
              100 kg+ to 5 ton+ Launch Vehicles — LEO, Sun-Synchronous &amp; GEO
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-3xl">
              Rideshare ports, ESPA-class deployments, and dedicated mission procurement from 100 kg+ to 5 ton+ across
              premier commercial and government-backed launch vehicles.
            </p>
          </div>

          <Orbital3DSim />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {launchVehicles.map((v) => (
              <div key={v.name} className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono text-sky-400">{v.operator}</div>
                  <h3 className="text-xl font-semibold text-white mt-1">{v.name}</h3>
                  <div className="mt-3 inline-block px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200">
                    {v.orbits}
                  </div>
                  <p className="text-sm text-slate-300 mt-3">{v.note}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/80 text-xs text-slate-400">
                  Capacity: <span className="text-slate-200">{v.payload}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="aviation" className="space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Executive Aviation Desk</span>
            <h2 className="text-3xl font-semibold text-white mt-1">
              Ultra-Long-Range Air Charter &amp; Fractional Jet Shares
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-3xl">
              Direct sourcing for non-stop intercontinental missions, fractional shares, and multi-year flight programs
              across flagship ultra-long-range business jets.
            </p>
          </div>

          <Jet3DSim />

          <div className="grid md:grid-cols-3 gap-5">
            {aviationFleet.map((j) => (
              <div key={j.model} className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-3">
                <h3 className="text-xl font-semibold text-white">{j.model}</h3>
                <div className="text-xs font-mono text-emerald-400">{j.range}</div>
                <p className="text-sm text-slate-300">{j.cabin}</p>
                <div className="pt-3 border-t border-slate-800/80 text-xs text-slate-400">{j.access}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="settlement" className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8 space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400">Treasury &amp; Settlement</span>
            <h2 className="text-2xl md:text-3xl font-semibold text-white mt-1">
              Accepted Payment &amp; Settlement Rails
            </h2>
            <p className="text-slate-300 text-sm mt-2 max-w-3xl">
              We accept <strong>USDT, USDC, BTC, ETH, SOL, XMR, ZEC</strong> and <strong>fiat USD via Fedwire ACH routing number with an NYC bank and SWIFT</strong>.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-2">
              <h3 className="text-base font-semibold text-white">Digital Assets &amp; Privacy Coins</h3>
              <p className="text-sm text-slate-300">
                Direct settlement and milestone escrow supported across:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {["USDT", "USDC", "BTC", "ETH", "SOL", "XMR", "ZEC"].map((coin) => (
                  <span
                    key={coin}
                    className="px-3 py-1 rounded-md bg-slate-900 border border-slate-700 font-mono text-xs text-sky-300"
                  >
                    {coin}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-2">
              <h3 className="text-base font-semibold text-white">Fiat USD Institutional Banking (NYC)</h3>
              <ul className="text-sm text-slate-300 space-y-1.5 list-disc list-inside">
                <li><strong>Fedwire</strong> domestic USD wire via NYC bank routing number</li>
                <li><strong>ACH</strong> U.S. commercial bank transfer via NYC bank routing number</li>
                <li><strong>SWIFT</strong> international USD wire settlement</li>
              </ul>
            </div>
          </div>
        </section>

        <InquiryDesk />
        <ContactUs />
      </main>

      <footer className="border-t border-slate-800 py-8 px-6 text-center text-xs text-slate-500">
        © 2026 Aeonic Space &amp; Aviation Brokerage · aeonic.space · Contact: sales@spacenet.network
      </footer>
    </div>
  );
}
