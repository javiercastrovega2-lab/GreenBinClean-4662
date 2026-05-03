import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useScrollReveal } from "../hooks/useReveal";

const startupCosts = [
  { item: "Pressure Washer", range: "$200–$300", icon: "💧", priority: "Essential" },
  { item: "Water Tank", range: "$100", icon: "🪣", priority: "Essential" },
  { item: "Cleaning Supplies", range: "$50", icon: "🧴", priority: "Essential" },
  { item: "Marketing Materials", range: "$50", icon: "📣", priority: "Launch" },
];

const resources = [
  {
    name: "Small Business Administration (SBA)",
    icon: "🏛️",
    desc: "Provides loans, grants, and business guidance to small business owners across the US.",
    link: "https://www.sba.gov",
    color: "#3b82f6",
  },
  {
    name: "Texas Economic Development",
    icon: "⭐",
    desc: "Supports Texas business growth with resources, incentives, and local market data.",
    link: "https://gov.texas.gov/business",
    color: "#f59e0b",
  },
  {
    name: "Houston Chamber of Commerce",
    icon: "🤝",
    desc: "Networking, local business support, events, and connections throughout Houston, TX.",
    link: "https://www.houston.org",
    color: "#16a34a",
  },
];

export default function Plan() {
  useScrollReveal();

  return (
    <div>
      <Navbar />

      {/* Hero */}
      <section className="hero-bg pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold mb-4" style={{ color: "#4ade80", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
            THE ROADMAP
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
            Business <span className="text-gradient-green">Plan</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.7)" }}>
            A clear plan from day one to a thriving multi-truck operation across Houston, Texas.
          </p>
        </div>
      </section>

      {/* 5-Year Plan */}
      <section className="section-dark py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-3 reveal" style={{ color: "#4ade80", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              LONG-TERM VISION
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white reveal delay-100" style={{ fontFamily: "Syne, sans-serif" }}>
              5-Year <span className="text-gradient-green">Growth Plan</span>
            </h2>
          </div>

          <div className="max-w-5xl mx-auto">
            <div
              className="rounded-3xl p-10 mb-10 reveal"
              style={{ background: "linear-gradient(135deg, #0f2d18, #16a34a22)", border: "1px solid rgba(74,222,128,0.2)" }}
            >
              <div className="flex items-start gap-6">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
                  style={{ background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.3)" }}
                >
                  🚀
                </div>
                <div>
                  <h3 className="font-bold text-2xl text-white mb-3" style={{ fontFamily: "Syne, sans-serif" }}>
                    The Big Picture
                  </h3>
                  <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.75)" }}>
                    In the next five years, I plan to expand this business across Houston, add more trucks, hire employees, and grow into a larger operation that serves thousands of residential and commercial customers.
                  </p>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative">
              <div
                className="absolute left-6 top-0 bottom-0 w-0.5"
                style={{ background: "linear-gradient(180deg, #16a34a, rgba(74,222,128,0.1))" }}
              />
              <div className="space-y-8">
                {[
                  {
                    year: "Year 1",
                    title: "Launch & Build",
                    items: ["Acquire equipment", "Start serving residential customers", "Build online presence", "Get first 50 regular clients"],
                    color: "#4ade80",
                  },
                  {
                    year: "Year 2",
                    title: "Grow & Systemize",
                    items: ["Expand to commercial clients", "Hire first employee", "Invest in a branded vehicle", "Reach 150+ customers"],
                    color: "#16a34a",
                  },
                  {
                    year: "Year 3",
                    title: "Scale Operations",
                    items: ["Add second service truck", "Expand to nearby Houston suburbs", "Build referral program", "Reach $100K revenue"],
                    color: "#15803d",
                  },
                  {
                    year: "Year 5",
                    title: "Full Operation",
                    items: ["Multi-truck fleet", "5+ employees", "City-wide Houston coverage", "Franchise potential"],
                    color: "#14532d",
                  },
                ].map((phase, i) => (
                  <div key={phase.year} className={`pl-16 relative reveal delay-${(i + 1) * 100}`}>
                    <div
                      className="absolute left-3.5 -translate-x-1/2 w-5 h-5 rounded-full border-2"
                      style={{ background: phase.color, borderColor: "#0a1f0f", top: "6px" }}
                    />
                    <div className="card-dark p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className="px-3 py-1 rounded-full text-xs font-bold"
                          style={{
                            background: `${phase.color}20`,
                            color: phase.color,
                            fontFamily: "JetBrains Mono, monospace",
                          }}
                        >
                          {phase.year}
                        </span>
                        <h4 className="font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>{phase.title}</h4>
                      </div>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {phase.items.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
                            <span style={{ color: "#4ade80" }}>→</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Startup Plan */}
      <section className="py-20" style={{ background: "#f0fdf4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-3 reveal" style={{ color: "#16a34a", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              GETTING STARTED
            </p>
            <h2 className="text-4xl md:text-5xl font-bold reveal delay-100" style={{ fontFamily: "Syne, sans-serif", color: "#0a1f0f" }}>
              Startup <span style={{ color: "#16a34a" }}>Plan</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Plan text */}
            <div className="reveal-left">
              <div
                className="rounded-2xl p-8"
                style={{ background: "linear-gradient(135deg, #0a1f0f, #0f2d18)", border: "1px solid rgba(74,222,128,0.2)" }}
              >
                <div className="text-4xl mb-4">📋</div>
                <h3 className="font-bold text-xl text-white mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
                  The Starting Strategy
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.75)" }}>
                  I will begin with basic equipment and start with residential customers, then expand into commercial services as the business grows and I gain experience, reputation, and capital.
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    "Start lean with core equipment only",
                    "Target residential homes in Houston",
                    "Use social media for free marketing",
                    "Reinvest profits into growth",
                    "Expand to commercial once stable",
                  ].map((step) => (
                    <div key={step} className="flex items-center gap-3 text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0"
                        style={{ background: "#16a34a", color: "white", fontWeight: "bold" }}
                      >
                        ✓
                      </span>
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Startup Costs */}
            <div className="reveal-right">
              <h3 className="font-bold text-xl mb-6 flex items-center gap-3" style={{ fontFamily: "Syne, sans-serif", color: "#0a1f0f" }}>
                <span>💰</span> Startup Costs
              </h3>
              <div className="space-y-4 mb-6">
                {startupCosts.map((cost) => (
                  <div
                    key={cost.item}
                    className="flex items-center justify-between p-4 rounded-xl"
                    style={{ background: "white", border: "1px solid #e5e7eb", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{cost.icon}</span>
                      <div>
                        <div className="font-semibold text-sm" style={{ fontFamily: "Syne, sans-serif", color: "#0a1f0f" }}>{cost.item}</div>
                        <span
                          className="text-xs px-2 py-0.5 rounded-full"
                          style={{
                            background: cost.priority === "Essential" ? "#f0fdf4" : "#fffbeb",
                            color: cost.priority === "Essential" ? "#16a34a" : "#d97706",
                          }}
                        >
                          {cost.priority}
                        </span>
                      </div>
                    </div>
                    <div className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif", color: "#16a34a" }}>
                      {cost.range}
                    </div>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div
                className="p-4 rounded-xl flex items-center justify-between"
                style={{ background: "linear-gradient(135deg, #16a34a, #14532d)" }}
              >
                <div className="font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>
                  Total Startup Investment
                </div>
                <div className="text-2xl font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>
                  ~$400–$500
                </div>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="max-w-5xl mx-auto mt-10">
            <div
              className="rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 reveal"
              style={{ background: "white", border: "1px solid #e5e7eb", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}
            >
              <div className="text-6xl flex-shrink-0">📍</div>
              <div>
                <div className="text-xs font-semibold mb-2" style={{ color: "#16a34a", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
                  SERVICE AREA
                </div>
                <h3 className="font-bold text-2xl mb-2" style={{ fontFamily: "Syne, sans-serif", color: "#0a1f0f" }}>
                  Houston, Texas
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>
                  Green Bin Clean proudly serves residential and commercial customers throughout Houston, TX. Starting local, growing city-wide — with plans to expand into Houston's suburbs and surrounding areas.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {["Houston Heights", "Katy", "Sugar Land", "The Woodlands", "Pearland", "Pasadena"].map(area => (
                    <span
                      key={area}
                      className="px-3 py-1 rounded-full text-xs"
                      style={{ background: "#f0fdf4", color: "#16a34a", border: "1px solid #bbf7d0" }}
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="section-dark py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-3 reveal" style={{ color: "#4ade80", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              TOOLS & SUPPORT
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white reveal delay-100" style={{ fontFamily: "Syne, sans-serif" }}>
              Business <span className="text-gradient-green">Resources</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {resources.map((r, i) => (
              <div key={r.name} className={`card-dark p-8 reveal delay-${(i + 1) * 100}`}>
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-5"
                  style={{ background: `${r.color}15`, border: `1px solid ${r.color}30` }}
                >
                  {r.icon}
                </div>
                <h3 className="font-bold text-white mb-3 text-base" style={{ fontFamily: "Syne, sans-serif" }}>
                  {r.name}
                </h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.6)" }}>
                  {r.desc}
                </p>
                <a
                  href={r.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold transition-colors duration-200"
                  style={{ color: r.color, fontFamily: "Syne, sans-serif" }}
                  onMouseEnter={(e) => (e.target as HTMLElement).style.textDecoration = "underline"}
                  onMouseLeave={(e) => (e.target as HTMLElement).style.textDecoration = "none"}
                >
                  Visit Resource →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
