import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useScrollReveal } from "../hooks/useReveal";

const ownerVsEmployee = [
  { category: "Income", owner: "Profit (Revenue – Expenses)", employee: "Fixed Salary" },
  { category: "Benefits", owner: "Self-paid (flexible)", employee: "Company-provided" },
  { category: "Taxes", owner: "Self-managed (self-employment)", employee: "Employer-managed" },
  { category: "Work Schedule", owner: "Flexible — I set my hours", employee: "Fixed schedule" },
  { category: "Risk Level", owner: "High (personal investment)", employee: "Low (stable income)" },
  { category: "Growth Potential", owner: "Unlimited — sky's the limit", employee: "Limited by promotions" },
  { category: "Control", owner: "Full control of decisions", employee: "Follows company rules" },
];

export default function Structure() {
  useScrollReveal();

  return (
    <div>
      <Navbar />

      {/* Hero */}
      <section className="hero-bg pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold mb-4" style={{ color: "#4ade80", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
            HOW THE BUSINESS WORKS
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
            Business <span className="text-gradient-green">Structure</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.7)" }}>
            Understanding how Green Bin Clean is organized, operated, and financially structured.
          </p>
        </div>
      </section>

      {/* Sole Proprietorship */}
      <section className="section-dark py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-left">
              <div
                className="w-24 h-24 rounded-2xl flex items-center justify-center text-5xl mb-8"
                style={{ background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.2)" }}
              >
                👤
              </div>
              <div
                className="px-3 py-1.5 rounded-full text-xs font-semibold inline-block mb-4"
                style={{ background: "rgba(74,222,128,0.15)", color: "#4ade80", fontFamily: "JetBrains Mono, monospace" }}
              >
                BUSINESS TYPE
              </div>
              <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
                Sole <span className="text-gradient-green">Proprietorship</span>
              </h2>
              <p className="text-base mb-6 leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
                <strong style={{ color: "#4ade80" }}>Definition:</strong> A sole proprietorship is a business owned and operated by one person — the simplest and most common business structure.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
                <strong style={{ color: "#4ade80" }}>Why I chose this:</strong> I chose this structure because I am starting independently with low startup costs and want full control of my business. It allows me to move fast, make my own decisions, and scale at my own pace.
              </p>
            </div>

            <div className="reveal-right">
              <div className="grid grid-cols-1 gap-4">
                {[
                  { icon: "💰", title: "Low Startup Cost", desc: "No registration fees or complex legal requirements to get started." },
                  { icon: "🎯", title: "Full Control", desc: "Every decision is mine — pricing, scheduling, marketing, everything." },
                  { icon: "📊", title: "Simple Taxes", desc: "Business income is reported on personal tax returns. Simple and straightforward." },
                  { icon: "⚡", title: "Fast to Launch", desc: "No waiting for approvals. I can start serving customers immediately." },
                ].map((item) => (
                  <div key={item.title} className="card-dark p-5 flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: "rgba(74,222,128,0.1)" }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1 text-sm" style={{ fontFamily: "Syne, sans-serif" }}>{item.title}</h4>
                      <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How I Make Money */}
      <section className="py-20" style={{ background: "#f0fdf4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-3 reveal" style={{ color: "#16a34a", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              REVENUE MODEL
            </p>
            <h2 className="text-4xl md:text-5xl font-bold reveal delay-100" style={{ fontFamily: "Syne, sans-serif", color: "#0a1f0f" }}>
              How I <span style={{ color: "#16a34a" }}>Make Money</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Profit formula */}
            <div
              className="rounded-2xl p-8 mb-10 text-center reveal"
              style={{ background: "linear-gradient(135deg, #0a1f0f, #0f2d18)", border: "1px solid rgba(74,222,128,0.2)" }}
            >
              <div className="flex flex-wrap items-center justify-center gap-4 text-2xl font-bold" style={{ fontFamily: "Syne, sans-serif" }}>
                <div className="px-6 py-3 rounded-xl" style={{ background: "rgba(74,222,128,0.2)", color: "#4ade80" }}>
                  Revenue
                </div>
                <span className="text-white text-3xl">−</span>
                <div className="px-6 py-3 rounded-xl" style={{ background: "rgba(239,68,68,0.15)", color: "#f87171" }}>
                  Expenses
                </div>
                <span className="text-white text-3xl">=</span>
                <div
                  className="px-6 py-3 rounded-xl animate-pulse-glow"
                  style={{ background: "linear-gradient(135deg, #16a34a, #4ade80)", color: "white" }}
                >
                  Profit 💰
                </div>
              </div>
              <p className="mt-6 text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                Profit is the money left after all expenses are paid.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 reveal">
              {/* Revenue */}
              <div className="card-light p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ fontFamily: "Syne, sans-serif", color: "#0a1f0f" }}>
                  <span>💚</span> Revenue Sources
                </h3>
                <ul className="space-y-3">
                  {[
                    "One-Time Cleaning — $25/visit",
                    "Weekly Cleaning — $20/visit",
                    "Monthly Cleaning — $30/visit",
                    "Commercial Cleaning — Custom pricing",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm" style={{ color: "#374151" }}>
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{ background: "#16a34a", color: "white" }}
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Expenses */}
              <div className="card-light p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ fontFamily: "Syne, sans-serif", color: "#0a1f0f" }}>
                  <span>📋</span> Business Expenses
                </h3>
                <ul className="space-y-3">
                  {[
                    "Cleaning supplies & chemicals",
                    "Water & utility costs",
                    "Transportation / fuel",
                    "Equipment maintenance",
                    "Marketing materials",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm" style={{ color: "#374151" }}>
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{ background: "#f3f4f6", color: "#6b7280", border: "1px solid #e5e7eb" }}
                      >
                        −
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Owner vs Employee Table */}
      <section className="section-dark py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-3 reveal" style={{ color: "#4ade80", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              COMPARISON
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white reveal delay-100" style={{ fontFamily: "Syne, sans-serif" }}>
              Owner <span className="text-gradient-green">vs</span> Employee
            </h2>
          </div>

          <div className="max-w-4xl mx-auto reveal">
            <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(74,222,128,0.2)" }}>
              <table className="green-table">
                <thead>
                  <tr>
                    <th style={{ width: "28%" }}>Category</th>
                    <th style={{ background: "linear-gradient(135deg, #16a34a, #14532d)" }}>🏢 Business Owner</th>
                    <th style={{ background: "#1c2a1e" }}>👷 Employee</th>
                  </tr>
                </thead>
                <tbody>
                  {ownerVsEmployee.map((row, i) => (
                    <tr key={row.category} style={{ background: i % 2 === 0 ? "rgba(74,222,128,0.03)" : "transparent" }}>
                      <td style={{ color: "#4ade80", fontFamily: "Syne, sans-serif", fontWeight: 600 }}>{row.category}</td>
                      <td>{row.owner}</td>
                      <td style={{ color: "rgba(255,255,255,0.5)" }}>{row.employee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-center text-sm mt-4" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "DM Sans, sans-serif" }}>
              I chose ownership for the freedom, growth potential, and unlimited upside.
            </p>
          </div>
        </div>
      </section>

      {/* Franchise vs Startup */}
      <section className="py-20" style={{ background: "#f9fafb" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-3 reveal" style={{ color: "#16a34a", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              MY DECISION
            </p>
            <h2 className="text-4xl md:text-5xl font-bold reveal delay-100" style={{ fontFamily: "Syne, sans-serif", color: "#0a1f0f" }}>
              Why Not a <span style={{ color: "#16a34a" }}>Franchise?</span>
            </h2>
            <p className="text-base mt-4 max-w-2xl mx-auto reveal delay-200" style={{ color: "#6b7280" }}>
              I chose to start my own business instead of buying a franchise because it gives me full control and requires less money upfront.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Franchise */}
            <div
              className="rounded-2xl p-8 reveal"
              style={{ background: "linear-gradient(135deg, #1c0a0a, #2d1a1a)", border: "1px solid rgba(239,68,68,0.2)" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-6"
                style={{ background: "rgba(239,68,68,0.15)" }}
              >
                🏪
              </div>
              <h3 className="font-bold text-xl text-white mb-4" style={{ fontFamily: "Syne, sans-serif" }}>Franchise</h3>
              <ul className="space-y-3">
                {[
                  "High upfront franchise fee ($10K–$50K+)",
                  "Strict brand rules to follow",
                  "Pay royalties on your revenue",
                  "Limited creative control",
                  "Someone else's vision",
                ].map((con) => (
                  <li key={con} className="flex items-start gap-3 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                    <span style={{ color: "#f87171" }}>✗</span>
                    {con}
                  </li>
                ))}
              </ul>
            </div>

            {/* Startup */}
            <div
              className="rounded-2xl p-8 reveal delay-200"
              style={{ background: "linear-gradient(135deg, #0a1f0f, #0f2d18)", border: "1px solid rgba(74,222,128,0.3)", boxShadow: "0 10px 40px rgba(22,163,74,0.15)" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-6"
                style={{ background: "rgba(74,222,128,0.15)" }}
              >
                🚀
              </div>
              <h3 className="font-bold text-xl mb-4 text-gradient-green" style={{ fontFamily: "Syne, sans-serif" }}>My Startup ✓</h3>
              <ul className="space-y-3">
                {[
                  "Low startup cost (~$400 total)",
                  "Full creative freedom",
                  "100% of profits are mine",
                  "My own brand identity",
                  "I make every decision",
                ].map((pro) => (
                  <li key={pro} className="flex items-start gap-3 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                    <span style={{ color: "#4ade80" }}>✓</span>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Risks & Rewards */}
      <section className="section-dark py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-3 reveal" style={{ color: "#4ade80", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              THE FULL PICTURE
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white reveal delay-100" style={{ fontFamily: "Syne, sans-serif" }}>
              Risks <span className="text-gradient-green">&</span> Rewards
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Risks */}
            <div className="card-dark p-8 reveal-left">
              <h3 className="font-bold text-xl text-white mb-6 flex items-center gap-3" style={{ fontFamily: "Syne, sans-serif" }}>
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                  style={{ background: "rgba(239,68,68,0.15)", color: "#f87171" }}
                >
                  ⚠
                </span>
                Risks
              </h3>
              <ul className="space-y-4">
                {[
                  { icon: "💸", text: "Losing initial investment in equipment and supplies" },
                  { icon: "👤", text: "Not getting enough customers at first" },
                  { icon: "🔧", text: "Equipment issues or breakdowns" },
                ].map((r) => (
                  <li key={r.text} className="flex items-start gap-4">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(239,68,68,0.1)", fontSize: "1.2rem" }}
                    >
                      {r.icon}
                    </span>
                    <span className="text-sm leading-relaxed pt-2" style={{ color: "rgba(255,255,255,0.7)" }}>
                      {r.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Rewards */}
            <div className="card-dark p-8 reveal-right" style={{ border: "1px solid rgba(74,222,128,0.3)" }}>
              <h3 className="font-bold text-xl text-white mb-6 flex items-center gap-3" style={{ fontFamily: "Syne, sans-serif" }}>
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                  style={{ background: "rgba(74,222,128,0.15)", color: "#4ade80" }}
                >
                  🏆
                </span>
                Rewards
              </h3>
              <ul className="space-y-4">
                {[
                  { icon: "👑", text: "Being my own boss with total freedom" },
                  { icon: "📈", text: "Unlimited income potential as I scale" },
                  { icon: "🌱", text: "Building a growing, impactful business" },
                ].map((r) => (
                  <li key={r.text} className="flex items-start gap-4">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(74,222,128,0.1)", fontSize: "1.2rem" }}
                    >
                      {r.icon}
                    </span>
                    <span className="text-sm leading-relaxed pt-2" style={{ color: "rgba(255,255,255,0.7)" }}>
                      {r.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
