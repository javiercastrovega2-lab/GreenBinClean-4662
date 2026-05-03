import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useScrollReveal } from "../hooks/useReveal";

export default function About() {
  useScrollReveal();

  return (
    <div>
      <Navbar />

      {/* Hero */}
      <section className="hero-bg pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <p className="text-sm font-semibold mb-4" style={{ color: "#4ade80", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              THE STORY BEHIND THE BRAND
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
              About the <span className="text-gradient-green">Founder</span>
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.7)" }}>
              Driven by purpose, built from the ground up.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="section-dark py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Avatar / Graphic */}
            <div className="reveal-left flex justify-center">
              <div className="relative">
                <div
                  className="w-72 h-72 rounded-3xl flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #16a34a, #14532d)",
                    boxShadow: "0 20px 60px rgba(22,163,74,0.4)",
                  }}
                >
                  <div className="text-center">
                    <div className="text-9xl mb-4">👤</div>
                    <div className="font-bold text-white text-xl" style={{ fontFamily: "Syne, sans-serif" }}>Founder</div>
                    <div className="text-sm mt-1" style={{ color: "#4ade80" }}>Green Bin Clean</div>
                  </div>
                </div>

                {/* Floating badges */}
                <div
                  className="absolute -top-4 -right-4 px-4 py-2 rounded-full text-sm font-bold animate-float"
                  style={{ background: "#4ade80", color: "#0a1f0f", fontFamily: "Syne, sans-serif" }}
                >
                  🌿 Eco-Founder
                </div>
                <div
                  className="absolute -bottom-4 -left-4 px-4 py-2 rounded-full text-sm font-bold animate-float"
                  style={{
                    background: "#0f2d18",
                    color: "#4ade80",
                    border: "1px solid rgba(74,222,128,0.4)",
                    fontFamily: "Syne, sans-serif",
                    animationDelay: "1.5s",
                  }}
                >
                  ✈️ Future Pilot
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="reveal-right">
              <div
                className="px-4 py-2 rounded-full text-sm inline-block mb-6"
                style={{
                  background: "rgba(74,222,128,0.1)",
                  border: "1px solid rgba(74,222,128,0.2)",
                  color: "#4ade80",
                  fontFamily: "DM Sans, sans-serif",
                }}
              >
                My Story
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
                Why I Started <span className="text-gradient-green">Green Bin Clean</span>
              </h2>
              <div className="space-y-5 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.75)" }}>
                <p>
                  I started Green Bin Clean because I noticed how dirty and smelly trash bins can get, and most people don't have the time or tools to clean them properly. I wanted to create a service that helps people keep their homes cleaner and healthier.
                </p>
                <p>
                  I am motivated to build my own business and become financially independent. I learn quickly, work hard, and stay focused on my goals. I am also working toward becoming a pilot, which has taught me discipline and responsibility.
                </p>
              </div>

              {/* Values */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                {[
                  { icon: "💡", label: "Fast Learner" },
                  { icon: "💪", label: "Hard Worker" },
                  { icon: "🎯", label: "Goal-Focused" },
                  { icon: "✈️", label: "Future Pilot" },
                ].map((v) => (
                  <div
                    key={v.label}
                    className="card-dark p-4 flex items-center gap-3"
                  >
                    <span className="text-2xl">{v.icon}</span>
                    <span className="font-semibold text-white text-sm" style={{ fontFamily: "Syne, sans-serif" }}>{v.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Elon Musk Inspiration */}
      <section className="py-20" style={{ background: "#f0fdf4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-3 reveal" style={{ color: "#16a34a", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em" }}>
              ENTREPRENEUR INSPIRATION
            </p>
            <h2 className="text-4xl md:text-5xl font-bold reveal delay-100" style={{ fontFamily: "Syne, sans-serif", color: "#0a1f0f" }}>
              Inspired by <span style={{ color: "#16a34a" }}>Elon Musk</span>
            </h2>
          </div>

          <div className="max-w-5xl mx-auto">
            <div
              className="rounded-3xl p-10 reveal"
              style={{ background: "linear-gradient(135deg, #0a1f0f, #0f2d18)", border: "1px solid rgba(74,222,128,0.2)" }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
                {/* Portrait */}
                <div className="flex justify-center md:justify-start">
                  <div
                    className="w-40 h-40 rounded-2xl flex flex-col items-center justify-center"
                    style={{ background: "rgba(74,222,128,0.1)", border: "2px solid rgba(74,222,128,0.2)" }}
                  >
                    <div className="text-6xl mb-2">🚀</div>
                    <div className="text-sm font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>Elon Musk</div>
                    <div className="text-xs mt-1" style={{ color: "#4ade80" }}>Tesla · SpaceX</div>
                  </div>
                </div>

                {/* Quote */}
                <div className="md:col-span-2">
                  <div className="text-5xl mb-4" style={{ color: "#4ade80", fontFamily: "Syne, sans-serif", lineHeight: 1 }}>"</div>
                  <p className="text-base leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.8)" }}>
                    Elon Musk is the founder of Tesla and SpaceX. He started by solving big problems and building innovative companies. He inspires me because he takes risks and never gives up.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {["🚗 Tesla", "🚀 SpaceX", "💡 Innovation", "🎯 Risk-Taker", "💪 Never Gives Up"].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold"
                        style={{
                          background: "rgba(74,222,128,0.1)",
                          color: "#4ade80",
                          border: "1px solid rgba(74,222,128,0.2)",
                          fontFamily: "DM Sans, sans-serif",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Key lessons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {[
                { icon: "🎯", title: "Solve Real Problems", desc: "Elon didn't just build products — he solved massive problems. I'm solving the bin cleaning problem in Houston." },
                { icon: "🔥", title: "Take Bold Risks", desc: "He bet everything on his vision. I'm investing in my business with the same conviction and drive." },
                { icon: "📈", title: "Never Give Up", desc: "SpaceX failed 3 times before succeeding. I will push through every obstacle to grow Green Bin Clean." },
              ].map((l) => (
                <div key={l.title} className="card-light p-6 reveal">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                    style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}
                  >
                    {l.icon}
                  </div>
                  <h3 className="font-bold text-base mb-2" style={{ fontFamily: "Syne, sans-serif", color: "#0a1f0f" }}>{l.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>{l.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
